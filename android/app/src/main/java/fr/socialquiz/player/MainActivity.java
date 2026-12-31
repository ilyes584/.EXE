package fr.socialquiz.player;

import android.app.Activity;
import android.os.Bundle;
import android.graphics.Color;
import android.view.View;
import android.view.ViewGroup;
import android.view.inputmethod.InputMethodManager;
import android.content.Context;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

public class MainActivity extends Activity {
    private LinearLayout root;
    private WebView webView;
    private EditText address;

    @Override public void onCreate(Bundle saved) {
        super.onCreate(saved);
        showConnectScreen();
    }

    private void showConnectScreen() {
        root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding(32, 48, 32, 32);
        root.setBackgroundColor(Color.rgb(250, 241, 250));

        TextView title = new TextView(this);
        title.setText("SOCIAL QUIZ");
        title.setTextSize(30);
        title.setTextColor(Color.rgb(121, 87, 245));
        title.setPadding(0, 0, 0, 20);
        root.addView(title);

        TextView info = new TextView(this);
        info.setText("Connecte ton téléphone au même Wi-Fi que le PC organisateur. Recopie l’adresse affichée sur l’écran organisateur (ex. http://192.168.1.20:3000).");
        info.setTextSize(16);
        info.setTextColor(Color.DKGRAY);
        root.addView(info);

        address = new EditText(this);
        address.setSingleLine(true);
        address.setHint("http://adresse-du-PC:port");
        address.setInputType( UriInputType());
        address.setText("http://");
        LinearLayout.LayoutParams fieldParams = new LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        fieldParams.topMargin = 24;
        root.addView(address, fieldParams);

        Button connect = new Button(this);
        connect.setText("SE CONNECTER");
        LinearLayout.LayoutParams buttonParams = new LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        buttonParams.topMargin = 16;
        root.addView(connect, buttonParams);
        connect.setOnClickListener(v -> connectToServer());

        setContentView(root);
    }

    private int UriInputType() {
        return android.text.InputType.TYPE_CLASS_TEXT | android.text.InputType.TYPE_TEXT_VARIATION_URI;
    }

    private void connectToServer() {
        String url = address.getText().toString().trim();
        if (!url.startsWith("http://") && !url.startsWith("https://")) url = "http://" + url;
        if (url.length() < 12) {
            Toast.makeText(this, "Entre l’adresse affichée sur le PC.", Toast.LENGTH_LONG).show();
            return;
        }
        ((InputMethodManager)getSystemService(Context.INPUT_METHOD_SERVICE))
            .hideSoftInputFromWindow(address.getWindowToken(), 0);

        webView = new WebView(this);
        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.getSettings().setLoadsImagesAutomatically(true);
        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient());
        setContentView(webView);
        webView.loadUrl(url);
    }

    @Override public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else showConnectScreen();
    }
}
