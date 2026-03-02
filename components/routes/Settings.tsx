import React from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";
import useAppColor from "../../themed/appColor";
import CustomView from "../../themed/CustomView";
import Icons from "../../assets/icons";
import { useNavigation } from "@react-navigation/native";
import { ListContainer, ListItem } from "../../shared/reusables";

const SettingsRoute = React.memo((props: any) => {
    const appColor = useAppColor();
    const navigation = useNavigation()

    React.useLayoutEffect(() => {
        props.navigation.setOptions({
            headerRight(props: any) {
                return <View onTouchEnd={() => navigation.goBack()} style={{backgroundColor: appColor.line_color, borderRadius: 50, marginRight: 25, width: 30, height: 30, alignItems: 'center', justifyContent: 'center'}}>
                        <Icons.TimesIcon style={{width: 25, height: 25}} />
                      </View>
            },
        })
    }, [appColor])

    return (
        <CustomView style={{backgroundColor: appColor.page_modal_bg, paddingBottom: 60}}>
            <View style={{paddingHorizontal: 15, marginTop: 10, marginBottom: 24}}>
                <View style={{backgroundColor: appColor.highlight_bg, borderWidth: 1, borderColor: appColor.line_color, borderRadius: 18, padding: 16}}>
                    <Text style={{color: appColor.bold_text, fontSize: 24, fontWeight: '700'}}>Settings</Text>
                    <Text style={{color: appColor.text_color, fontSize: 14, marginTop: 8}}>Manage account, preferences, and app behavior.</Text>
                </View>
            </View>
                        
            <View style={{paddingHorizontal: 15, marginBottom: 20}}>
                <Text style={{textTransform: 'uppercase', color: appColor.text_color, padding: 10, letterSpacing: 1}}>Account</Text>
                <ListContainer>
                    <ListItem icon={<Icons.EmailIcon style={{width: 25, height: 25}} />} title="Email" label="testtest2024@gmail.com" />
                    <ListItem icon={<Icons.PlusSquareIcon style={{width: 25, height: 25}} />} title="Subscription" label="Free Plan" />
                    <ListItem icon={<Icons.ArrowUpIcon style={{width: 25, height: 25}} />} title="Upgrade to ChatGPT Plus" label="" />
                    <ListItem icon={<Icons.RestoreIcon style={{width: 25, height: 25}} />} title="Restore purchases" label="" />
                    <ListItem subContentStyle={{borderBottomWidth: 0, borderBottomColor: 'transparent'}} icon={<Icons.DatabaseIcon style={{width: 25, height: 25}} />} hasPage={true} title="Data Controls" label="" />
                </ListContainer>
            </View>

            <View style={{paddingHorizontal: 15, marginBottom: 20}}>
                <Text style={{textTransform: 'uppercase', color: appColor.text_color, padding: 10, letterSpacing: 1}}>App</Text>
                <ListContainer>
                    <ListItem icon={<Icons.GlobeIcon style={{width: 25, height: 25}} />} title="App Language" label="English" />
                    <ListItem onPress={() => null} subContentStyle={{borderBottomWidth: 0, borderBottomColor: 'transparent'}} icon={<Icons.ColorIcon style={{width: 25, height: 25}} />} title="Color Scheme" label={<Text style={{fontSize: 17, color: appColor.text_color, textTransform: 'capitalize'}}>dark</Text>} />
                    
                </ListContainer>
            </View>
            

            <View style={{paddingHorizontal: 15, marginBottom: 20}}>
                            <Text style={{textTransform: 'uppercase', color: appColor.text_color, padding: 10, letterSpacing: 1}}>Speech</Text>
                <ListContainer>
                    <ListItem subContentStyle={{borderBottomWidth: 0, borderBottomColor: 'transparent'}} icon={<Icons.GlobeIcon style={{width: 25, height: 25}} />} title="Main Language" label="Auto-Detect" />
                </ListContainer>
            </View>

            <View style={{paddingHorizontal: 15, marginBottom: 20}}>
                            <Text style={{textTransform: 'uppercase', color: appColor.text_color, padding: 10, letterSpacing: 1}}>About</Text>
                <ListContainer>
                    <ListItem icon={<Icons.HelpIcon style={{width: 25, height: 25}} />} title="Help Center" label="" />
                    <ListItem icon={<Icons.PadlockIcon style={{width: 25, height: 25}} />} title="Privacy Policy" label="" />
                    <ListItem subContentStyle={{borderBottomWidth: 0, borderBottomColor: 'transparent'}} icon={<Icons.CircleIcon style={{width: 20, height: 20}} />} title="ChatGPT for iOS" label="" />
                </ListContainer>
            </View>

            <View style={{paddingHorizontal: 15, marginBottom: 20}}>
                <ListContainer>
                    <ListItem subContentStyle={{borderBottomWidth: 0, borderBottomColor: 'transparent'}} icon={<Icons.LogoutIcon style={{width: 20, height: 20}} />} title="Log out" label="" />
                </ListContainer>
            </View>
        </CustomView>
    )
})

export default SettingsRoute