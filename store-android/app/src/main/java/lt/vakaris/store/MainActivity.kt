package lt.vakaris.store

import android.annotation.SuppressLint
import android.app.Activity
import android.app.DownloadManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.provider.Settings
import android.webkit.JavascriptInterface
import android.webkit.URLUtil
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

const val STORE = "https://vakajank-cy.github.io/vakajank-cy-github-io/store/?app=android"

/** The App Store page in a WebView. The page asks [Bridge] which apps are installed and to download and install APKs. */
class MainActivity : Activity() {
    lateinit var web: WebView
    var pendingInstall: File? = null

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        web = WebView(this)
        web.fitsSystemWindows = true
        with(web.settings) {
            javaScriptEnabled = true
            domStorageEnabled = true
        }
        web.addJavascriptInterface(Bridge(this), "StoreAndroid")
        web.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val u = request.url
                if (u.host == "vakajank-cy.github.io") return false
                // GitHub, source code and other sites open in the browser
                runCatching { startActivity(Intent(Intent.ACTION_VIEW, u)) }
                return true
            }

            override fun onReceivedError(view: WebView, request: WebResourceRequest, error: WebResourceError) {
                if (request.isForMainFrame) view.loadUrl("file:///android_asset/offline.html")
            }
        }
        // files that are not APKs (e.g. a .zip) go to the phone's Downloads
        web.setDownloadListener { url, _, disposition, mime, _ ->
            val name = URLUtil.guessFileName(url, disposition, mime)
            if (name.endsWith(".apk", true)) Bridge(this).install(url, name)
            else {
                val dm = getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
                dm.enqueue(DownloadManager.Request(Uri.parse(url)).setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, name)
                    .setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED))
            }
        }
        setContentView(web)
        val receiver = object : BroadcastReceiver() {
            override fun onReceive(c: Context, i: Intent) {
                val id = i.getLongExtra(DownloadManager.EXTRA_DOWNLOAD_ID, -1)
                Bridge.finished(this@MainActivity, id)
            }
        }
        if (Build.VERSION.SDK_INT >= 33) registerReceiver(receiver, IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE), Context.RECEIVER_EXPORTED)
        else @Suppress("UnspecifiedRegisterReceiverFlag") registerReceiver(receiver, IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE))
        if (savedInstanceState != null) web.restoreState(savedInstanceState) else web.loadUrl(intent?.dataString?.takeIf { it.startsWith("https://vakajank-cy.github.io/") } ?: STORE)
    }

    override fun onResume() {
        super.onResume()
        // back from "Allow from this source": install what was waiting
        val f = pendingInstall
        if (f != null && (Build.VERSION.SDK_INT < 26 || packageManager.canRequestPackageInstalls())) {
            pendingInstall = null
            Bridge.openInstaller(this, f)
        }
        if (::web.isInitialized) web.evaluateJavascript("window.storeRefresh && window.storeRefresh()", null)
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        web.saveState(outState)
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        web.evaluateJavascript("window.storeBack ? window.storeBack() : false") { r ->
            if (r != "true") { if (web.canGoBack()) web.goBack() else @Suppress("DEPRECATION") super.onBackPressed() }
        }
    }
}

class Bridge(private val act: MainActivity) {
    private val dm = act.getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager

    /** Which of these apps are installed: {"package": "versionName"}. */
    @JavascriptInterface
    fun installed(json: String): String {
        val out = JSONObject()
        val list = runCatching { JSONArray(json) }.getOrDefault(JSONArray())
        for (i in 0 until list.length()) {
            val p = list.optString(i)
            runCatching {
                @Suppress("DEPRECATION")
                val info = act.packageManager.getPackageInfo(p, 0)
                out.put(p, info.versionName ?: "")
            }
        }
        return out.toString()
    }

    /** Downloads an APK; when it is done Android's installer opens. Returns the download id. */
    @JavascriptInterface
    fun install(url: String, name: String): String {
        if (!url.startsWith("https://")) return "-1"
        val safe = name.replace(Regex("[^A-Za-z0-9._-]"), "_").ifBlank { "app.apk" }
        val dir = act.getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS) ?: return "-1"
        File(dir, safe).delete()
        val req = DownloadManager.Request(Uri.parse(url))
            .setTitle(safe)
            .setMimeType("application/vnd.android.package-archive")
            .setDestinationInExternalFilesDir(act, Environment.DIRECTORY_DOWNLOADS, safe)
            .setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE)
        val id = dm.enqueue(req)
        files[id] = File(dir, safe)
        return id.toString()
    }

    /** {"done": bytes, "total": bytes, "status": "running" | "done" | "failed"} */
    @JavascriptInterface
    fun progress(id: String): String {
        val c = dm.query(DownloadManager.Query().setFilterById(id.toLongOrNull() ?: return "{}")) ?: return "{}"
        c.use {
            if (!it.moveToFirst()) return "{}"
            val done = it.getLong(it.getColumnIndexOrThrow(DownloadManager.COLUMN_BYTES_DOWNLOADED_SO_FAR))
            val total = it.getLong(it.getColumnIndexOrThrow(DownloadManager.COLUMN_TOTAL_SIZE_BYTES))
            val st = when (it.getInt(it.getColumnIndexOrThrow(DownloadManager.COLUMN_STATUS))) {
                DownloadManager.STATUS_SUCCESSFUL -> "done"
                DownloadManager.STATUS_FAILED -> "failed"
                else -> "running"
            }
            return JSONObject().put("done", done).put("total", total).put("status", st).toString()
        }
    }

    @JavascriptInterface
    fun open(pkg: String): Boolean {
        val i = act.packageManager.getLaunchIntentForPackage(pkg) ?: return false
        act.runOnUiThread { act.startActivity(i) }
        return true
    }

    @JavascriptInterface
    fun version(): String = runCatching { @Suppress("DEPRECATION") act.packageManager.getPackageInfo(act.packageName, 0).versionName }.getOrNull() ?: ""

    companion object {
        val files = HashMap<Long, File>()

        fun finished(act: MainActivity, id: Long) {
            val f = files.remove(id) ?: return
            if (!f.exists() || f.length() == 0L) return
            if (Build.VERSION.SDK_INT >= 26 && !act.packageManager.canRequestPackageInstalls()) {
                act.pendingInstall = f
                act.startActivity(Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + act.packageName)))
                return
            }
            openInstaller(act, f)
        }

        fun openInstaller(act: Activity, f: File) {
            val uri = Uri.parse("content://lt.vakaris.store.files/" + Uri.encode(f.name))
            val i = Intent(Intent.ACTION_VIEW).setDataAndType(uri, "application/vnd.android.package-archive")
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
            act.startActivity(i)
        }
    }
}
