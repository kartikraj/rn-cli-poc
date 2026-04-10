/**
 * NativeToastModuleBridge.m — ObjC bridge declarations for NativeToastModule.swift.
 * Registers the Swift class with React Native's TurboModule interop registry.
 */

#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(NativeToast, NSObject)
RCT_EXTERN_METHOD(showNativeToast:(NSString *)message)
@end
