package com.rnpoc

import android.widget.Toast
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.module.annotations.ReactModule

@ReactModule(name = NativeToastModule.NAME)
class NativeToastModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

  override fun getName(): String = NAME

  @ReactMethod
  fun showNativeToast(message: String) {
    Toast.makeText(reactContext, message, Toast.LENGTH_SHORT).show()
  }

  companion object {
    const val NAME = "NativeToast"
  }
}
