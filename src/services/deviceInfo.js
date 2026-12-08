import * as Device from 'expo-device';

export function getDeviceDetails() {
  return {
    brand: Device.brand ?? 'Unknown',
    manufacturer: Device.manufacturer ?? 'Unknown',
    modelName: Device.modelName ?? 'Unknown',
    osName: Device.osName ?? 'Unknown',
    osVersion: Device.osVersion ?? 'Unknown',
    deviceType: Device.deviceType ?? null
  };
}
