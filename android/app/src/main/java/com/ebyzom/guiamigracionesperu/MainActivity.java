package com.ebyzom.guiamigracionesperu;

import android.os.Bundle;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;

import androidx.core.splashscreen.SplashScreen;

import com.getcapacitor.BridgeActivity;
import com.google.android.gms.ads.AdListener;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;

public class MainActivity extends BridgeActivity {
    private static final String TAG = "MainActivity";
    private AdView adView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        SplashScreen.installSplashScreen(this);
        super.onCreate(savedInstanceState);
        setupBannerAd();
    }

    private void setupBannerAd() {
        try {
            MobileAds.initialize(this, initializationStatus -> { });

            adView = new AdView(this);
            adView.setAdUnitId(getString(R.string.admob_banner_unit_id));
            adView.setAdSize(AdSize.BANNER);

            FrameLayout.LayoutParams params = new FrameLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.WRAP_CONTENT
            );
            params.gravity = Gravity.BOTTOM;

            ViewGroup rootView = findViewById(android.R.id.content);
            if (rootView == null) {
                return;
            }
            rootView.addView(adView, params);

            adView.setAdListener(new AdListener() {
                @Override
                public void onAdLoaded() {
                    adView.post(MainActivity.this::applyBannerInset);
                }

                @Override
                public void onAdFailedToLoad(LoadAdError adError) {
                    Log.w(TAG, "Banner ad failed to load: " + adError.getMessage());
                }
            });

            adView.loadAd(new AdRequest.Builder().build());
        } catch (RuntimeException exception) {
            Log.e(TAG, "Banner ad setup failed", exception);
            adView = null;
        }
    }

    private void applyBannerInset() {
        try {
            if (adView == null || getBridge() == null || getBridge().getWebView() == null) {
                return;
            }
            int height = adView.getHeight();
            if (height <= 0 && adView.getAdSize() != null) {
                height = adView.getAdSize().getHeightInPixels(this);
            }
            if (height <= 0) {
                return;
            }
            View webView = getBridge().getWebView();
            ViewGroup.LayoutParams current = webView.getLayoutParams();
            if (!(current instanceof ViewGroup.MarginLayoutParams)) {
                return;
            }
            ViewGroup.MarginLayoutParams marginParams = (ViewGroup.MarginLayoutParams) current;
            if (marginParams.bottomMargin == height) {
                return;
            }
            marginParams.bottomMargin = height;
            webView.setLayoutParams(marginParams);
        } catch (RuntimeException exception) {
            Log.e(TAG, "Could not inset web content above the banner", exception);
        }
    }

    @Override
    public void onPause() {
        if (adView != null) {
            adView.pause();
        }
        super.onPause();
    }

    @Override
    public void onResume() {
        super.onResume();
        if (adView != null) {
            adView.resume();
        }
    }

    @Override
    public void onDestroy() {
        if (adView != null) {
            adView.destroy();
        }
        super.onDestroy();
    }
}
