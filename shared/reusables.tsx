import React from "react";
import { View, Text, ViewStyle} from "react-native";
import Icons from "../assets/icons";
import useAppColor from "../themed/appColor";
import { IListItemProp, TMessageSender } from "./types";
import Markdown from 'react-native-markdown-display';

export const MessageBox = React.memo((props: {message: string, sender: TMessageSender, style?: ViewStyle}) => {
    const appColor = useAppColor()
    return (
        <View key={Math.floor(Math.random() * 999999999).toString()} style={[{width: '100%', flexDirection: 'row', marginBottom: 16, justifyContent: props.sender == 'user' ? 'flex-end' : 'flex-start'}, props.style]}>
            {
                props.sender !== 'user' &&
                <View style={{width: 36, height: 36, marginRight: 10, borderRadius: 60, alignItems: 'center', justifyContent: 'center', borderColor: appColor.line_color, borderWidth: 1, backgroundColor: appColor.highlight_bg}}>
                    <Icons.OpenAIIcon style={{width: 25, height: 25}} />
                </View>
            }
            <View style={{backgroundColor: props.sender == 'user' ? appColor.highlight_bg : appColor.page_modal_bg, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14, maxWidth: props.sender == 'user' ? '78%' : '82%', borderWidth: 1, borderColor: appColor.line_color}}>
                <Markdown style={{
                    body: {fontSize: 16, lineHeight: 24, color: appColor.bold_text},
                    code_block: {
                        backgroundColor: appColor.highlight_bg,
                        borderWidth: 0,
                    }
                    }}>{props.message}</Markdown>
            </View>
        </View>
    )
})

export const ListContainer = React.memo((props: {style?: ViewStyle; children: any}) => {
    const appColor = useAppColor()
    return (
        <View style={[{backgroundColor: appColor.settings_list_bg, borderRadius: 14, borderColor: appColor.line_color, borderWidth: 1}, props.style]}>
            {props.children}
        </View>
    )
})

export const ListItem = React.memo((props: IListItemProp) => {
    const appColor = useAppColor()
    return (
        <View onTouchEnd={props.onPress} style={[{flexDirection: 'row', alignItems: 'center',}, props.style]}>
            <View style={{margin: 15,}}>{props.icon}</View>
            <View style={[{flex: 1, borderBottomColor: appColor.line_color, borderBottomWidth: .8, paddingVertical: 15, flexDirection: 'row', paddingRight: 12, justifyContent: 'space-between'}, props.subContentStyle]}>
                <View><Text style={{fontSize: 17, color: appColor.bold_text, fontWeight: '600'}}>{props.title}</Text></View>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    {
                        typeof props.label === 'string'
                            ? <Text style={{fontSize: 16, color: appColor.text_color}}>{props.label}</Text>
                            : props.label
                    }
                    {
                        props.hasPage &&
                        <Icons.AngleRightIcon style={{width: 24, height: 24, opacity: .7, marginLeft: 8}} />
                    }
                </View>
            </View>
        </View>
    )
})