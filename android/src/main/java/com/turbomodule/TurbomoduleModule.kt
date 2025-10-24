package com.turbomodule

import android.os.Build
import android.content.Context
import android.content.IntentFilter
import android.os.BatteryManager
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.Promise
import com.facebook.react.module.annotations.ReactModule

@ReactModule(name = TurbomoduleModule.NAME)
class TurbomoduleModule(reactContext: ReactApplicationContext) :
  NativeTurbomoduleSpec(reactContext) {

  override fun getName(): String {
    return NAME
  }

  // Example method
  // See https://reactnative.dev/docs/native-modules-android
  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }

  // DeviceInfo methods
  override fun getDeviceName(): String {
    return "${Build.MANUFACTURER} ${Build.MODEL}"
  }

  override fun getSystemVersion(): String {
    return Build.VERSION.RELEASE
  }

  override fun getBatteryLevel(promise: Promise) {
    try {
      val batteryManager = reactApplicationContext.getSystemService(Context.BATTERY_SERVICE) as BatteryManager
      val batteryLevel = batteryManager.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)
      promise.resolve(batteryLevel.toDouble() / 100.0)
    } catch (e: Exception) {
      promise.reject("BATTERY_ERROR", "Failed to get battery level", e)
    }
  }

  override fun getDeviceId(): String {
    return Build.ID
  }

  override fun getModel(): String {
    return Build.MODEL
  }

  companion object {
    const val NAME = "Turbomodule"
  }
}
