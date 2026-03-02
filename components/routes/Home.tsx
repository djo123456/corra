import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { DrawerItem, createDrawerNavigator } from '@react-navigation/drawer';
import ChatPage from "../sub-routes/ChatPage";
import Icons from "../../assets/icons";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import { DrawerActions } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import ExplorePage from "../sub-routes/ExplorePage";
import useAppColor from "../../themed/appColor";
import { useAppDispatch, useAppSelector } from "../../shared/hooks";
import { clearMessages } from "../../shared/rdx-slice";

const Drawer = createDrawerNavigator();

const Home  = React.memo((props: any) => {
    const appColor = useAppColor()
    const conversation = useAppSelector(state => state.main.messages);
    const dispatch = useAppDispatch()
    const current_page = useAppSelector(state => state.main.active_drawer_route)

    return (
        <Drawer.Navigator drawerContent={(drawerProps) => {
            return <SafeAreaView style={{flex: 1, backgroundColor: appColor.page_modal_bg, paddingHorizontal: 16}}>
                    <View style={{paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: appColor.line_color}}>
                        <Text style={{color: appColor.bold_text, fontSize: 24, fontWeight: '700'}}>Converse AI</Text>
                        <Text style={{color: appColor.text_color, fontSize: 14, marginTop: 6}}>Your personal AI workspace</Text>
                    </View>

                    <View style={{flexDirection: 'row', marginVertical: 16, position: 'relative', alignItems: 'center', justifyContent: 'center'}}>
                        <TextInput 
                            style={[styles.search_box, {backgroundColor: appColor.search_box, color: appColor.text_color}]}
                            placeholder="Search conversations" 
                            placeholderTextColor={appColor.text_color}
                        />
                        <View style={{position: 'absolute', left: 16, opacity: .7}}>
                            <Icons.SearchIcon style={{width: 25, height: 25}} />
                        </View>
                    </View>

                    <ScrollView style={{flex: 1}}>
                        <DrawerItem focused={current_page == "chatpage"} activeTintColor={appColor.bold_text} inactiveTintColor={appColor.text_color}  activeBackgroundColor={appColor.highlight_bg}
                            style={{borderRadius: 14, marginBottom: 8}}
                            icon={() => <View style={{padding: 8, borderRadius: 30, backgroundColor: appColor.line_color}}>
                                            <Icons.OpenAIIcon mode="light" style={{width: 20, height: 20}} /></View>}
                            onPress={() => drawerProps.navigation.navigate('ChatPage')} label={"ChatGPT"} />
                        <DrawerItem focused={current_page == "explorepage"} activeTintColor={appColor.bold_text} inactiveTintColor={appColor.text_color} activeBackgroundColor={appColor.highlight_bg}
                            style={{borderRadius: 14}}
                            icon={() => <View style={{padding: 8}}><Icons.MenuCircleIcon style={{width: 20, height: 20}} /></View>}
                            onPress={() => drawerProps.navigation.navigate('ExplorePage')} label={"Explore GPTs"} />
                    </ScrollView>

                    <View onTouchEnd={() => props.navigation.navigate('Settings')} style={{flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 14, backgroundColor: appColor.settings_list_bg, borderRadius: 16, marginBottom: 8, justifyContent:'space-between', alignItems: 'center', borderWidth: 1, borderColor: appColor.line_color}}>
                        <View style={{flexDirection: 'row', alignItems: 'center'}}>
                            <View style={{width: 40, height: 40, backgroundColor: appColor.secondary, borderRadius: 12, alignItems: 'center', justifyContent: 'center'}}>
                                <Text style={{color: 'white', fontWeight: '600', fontSize: 20}}>P</Text>
                            </View>
                            <View style={{marginLeft: 12}}>
                                <Text style={{fontWeight: '600', fontSize: 16, color: appColor.bold_text}}>Paulos Ab</Text>
                                <Text style={{fontSize: 12, color: appColor.text_color}}>Free Plan</Text>
                            </View>
                        </View>
                        <View style={{opacity: .8}}>
                            <Icons.DotsIcon style={{width: 25, height: 25}} />
                        </View>
                    </View>
                </SafeAreaView>
        }} screenOptions={{
            drawerStyle: {
                width: '80%',
                backgroundColor: appColor.page_modal_bg
            },
            headerShadowVisible: false,
            headerStyle: {
                backgroundColor: appColor.main_bg
            },
            headerLeft: () => <TouchableOpacity style={{marginLeft: 15}} onPress={() => props.navigation.dispatch(DrawerActions.openDrawer())}><Icons.MenuIcon style={{width: 30, height: 30}} /></TouchableOpacity>,
            headerTitleStyle: {
                color: appColor.bold_text,
                fontSize: 20,
                fontWeight: '700'
            }
        }}>
            <Drawer.Screen name="ChatPage" options={{
                headerStyle: {
                    backgroundColor: appColor.main_bg
                },
                headerTitle(props) {
                    return <View>
                                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                    <Text style={{color: appColor.bold_text, fontSize: 20, fontWeight: '700'}}>Chat</Text>
                                    <Icons.AngleRightIcon style={{marginLeft: 4, width: 18, height: 18, opacity: .6}} />
                                </View>
                            </View>
                },
                headerRight: () => {
                    return <View style={{marginRight: 20, opacity: conversation.length == 0 ? .4 : 1}} onTouchEnd={() => dispatch(clearMessages())}>
                                <Icons.EditPenIcon onPress={() => dispatch(clearMessages())} style={{width: 22, height: 22}} />
                            </View>
                }
            }} component={ChatPage} />
            <Drawer.Screen name="ExplorePage" 
                options={{
                    headerStyle: {
                        backgroundColor: appColor.main_bg
                    },
                    headerTitleStyle: {
                        color: appColor.bold_text
                    },
                    headerTitle: 'Explore',
                    headerRight() {
                        return <View style={{marginRight: 15}}>
                            <Icons.SearchIcon style={{width: 30, height: 30}} />
                        </View>
                    },
                }}
             component={ExplorePage} />
        </Drawer.Navigator>
    )
})

const styles = StyleSheet.create({
    search_box: {
        width: '90%', 
        borderRadius: 14,
        height: 46,
        paddingHorizontal: 12,
        fontSize: 16,
        paddingLeft: 35,
    }
})

export default Home