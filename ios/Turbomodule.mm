#import "Turbomodule.h"
#import <UIKit/UIKit.h>

@implementation Turbomodule

- (NSNumber *)multiply:(double)a b:(double)b {
    NSNumber *result = @(a * b);
    return result;
}

// DeviceInfo methods
- (NSString *)getDeviceName {
    NSString *deviceName = [[UIDevice currentDevice] name];
    NSLog(@"Current Device Name: %@", deviceName); // Logs the device name to the console
    return deviceName;
}

- (NSString *)getSystemVersion {
    return [[UIDevice currentDevice] systemVersion];
}

- (void)getBatteryLevel:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject {
    [[UIDevice currentDevice] setBatteryMonitoringEnabled:YES];
    float batteryLevel = [[UIDevice currentDevice] batteryLevel];
    
    if (batteryLevel < 0.0) {
        reject(@"BATTERY_ERROR", @"Battery level unavailable", nil);
    } else {
        resolve(@(batteryLevel));
    }
}

- (NSString *)getDeviceId {
    return [[[UIDevice currentDevice] identifierForVendor] UUIDString];
}

- (NSString *)getModel {
    return [[UIDevice currentDevice] model];
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
    return std::make_shared<facebook::react::NativeTurbomoduleSpecJSI>(params);
}

+ (NSString *)moduleName
{
  return @"Turbomodule";
}

@end
