package in.savebite.marketplace;

import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.Toast;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.SystemBarStyle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    private long lastBackPressMs = 0L;
    private Toast exitToast = null;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        int slate950 = Color.parseColor("#020617");
        EdgeToEdge.enable(
            this,
            SystemBarStyle.dark(slate950),
            SystemBarStyle.dark(slate950)
        );

        // Configure WebView for smooth native rendering, caching & zero white flicker
        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView webView = this.bridge.getWebView();
            webView.setBackgroundColor(slate950);
            webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);

            WebSettings settings = webView.getSettings();
            settings.setCacheMode(WebSettings.LOAD_DEFAULT);
            settings.setDomStorageEnabled(true);
            settings.setDatabaseEnabled(true);
        }

        // Step-by-step backward navigation through SPA history, with double-back-to-exit guard at root
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView webView = getBridge() != null ? getBridge().getWebView() : null;
                String currentUrl = webView != null ? webView.getUrl() : null;
                boolean isOfflineScreen = currentUrl != null && currentUrl.endsWith("/offline.html");

                if (webView != null && !isOfflineScreen && webView.canGoBack()) {
                    lastBackPressMs = 0L;
                    webView.goBack();
                    return;
                }

                long now = System.currentTimeMillis();
                if (now - lastBackPressMs < 2000L) {
                    if (exitToast != null) {
                        exitToast.cancel();
                    }
                    moveTaskToBack(true);
                    return;
                }

                lastBackPressMs = now;
                if (webView != null && !isOfflineScreen) {
                    webView.evaluateJavascript(
                        "(function(){ if (window.__savebiteHandleRootBack) { window.__savebiteHandleRootBack(); return true; } return false; })()",
                        value -> {
                            if (!"true".equals(value)) {
                                showNativeExitToast();
                            }
                        }
                    );
                } else {
                    showNativeExitToast();
                }
            }
        });
    }

    private void showNativeExitToast() {
        if (exitToast != null) {
            exitToast.cancel();
        }
        exitToast = Toast.makeText(this, "Press back again to exit SaveBite", Toast.LENGTH_SHORT);
        exitToast.show();
    }
}
