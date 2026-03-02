import React from "react";
import { StyleSheet, Text, View } from "react-native";
import CustomView from "../../themed/CustomView";
import Icons from "../../assets/icons";
import { SafeAreaView } from "react-native-safe-area-context";
import {Camera, CameraDevice, useCameraDevice, useCameraPermission} from 'react-native-vision-camera'
import useAppColor from "../../themed/appColor";

const CameraPage = React.memo((props: any) => {
    const appColor = useAppColor()
    const device = useCameraDevice('back') as CameraDevice;
    const permission = useCameraPermission()
    const [grantedPermission, setGrantedPermission] = React.useState<boolean>(false)

    const handleReqeustPermission = React.useCallback(async () => {
        const req_perm = await permission.requestPermission()
        setGrantedPermission(req_perm)
    }, [permission])

    React.useEffect(() => {
        handleReqeustPermission()
    }, [permission])

    return (
        <CustomView style={{backgroundColor: appColor.main_bg}}>
            <SafeAreaView style={{paddingHorizontal: 14}}>
            <View onTouchEnd={() => props.navigation.goBack()} style={{width: 42, height: 42, borderRadius: 999, backgroundColor: appColor.highlight_bg, borderWidth: 1, borderColor: appColor.line_color, alignItems: 'center', justifyContent: 'center', marginBottom: 10}}>
                <Icons.TimesIcon style={{width: 40, height: 40}} mode="dark"  />
            </View>
            {
                (grantedPermission && device) ?
                <Camera
                    style={[StyleSheet.absoluteFill, {borderRadius: 18, marginTop: 56}]}
                    device={device}
                    isActive={true}
                />:
                <View style={{marginTop: 50, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: appColor.line_color, backgroundColor: appColor.highlight_bg}}>
                    <Text style={{color: appColor.bold_text, fontSize: 20}}>
                        Camera device not available on this device
                    </Text>
                </View>
            }

            </SafeAreaView>
        </CustomView>
    )
})

export default CameraPage