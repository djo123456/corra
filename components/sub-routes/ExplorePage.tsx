import React from "react";
import { View } from "react-native";
import CustomView from "../../themed/CustomView";
import { ScrollView } from "react-native-gesture-handler";
import { Text } from "react-native-paper";
import useAppColor from "../../themed/appColor";
import { useAppDispatch } from "../../shared/hooks";
import { setActiveDrawerRoute } from "../../shared/rdx-slice";
import { useIsFocused } from "@react-navigation/native"; // added after the tutorial

const ExplorePage = React.memo((props: any) => {
    const appColor = useAppColor()
    const dispatch = useAppDispatch()
    const isFocused = useIsFocused() // added after the tutorial
    const categories = ['Top Picks', 'Writing', 'Productivity', 'Research', 'Education', 'Programming']
    const cards = [
        {title: 'Video GPT by VEED', description: 'Create social-ready videos and scripts quickly with AI prompts.', by: 'By veed.io'},
        {title: 'Maths Solver', description: 'Step-by-step tutoring for algebra, calculus, and exam prep.', by: 'By studyx.ai'},
        {title: 'SQL Expert', description: 'Optimize queries, fix joins, and explain execution plans.', by: 'By Dmitry Khanukov'},
        {title: 'Framework Finder', description: 'Pick the right thinking framework for business and product decisions.', by: 'By Ethan R Mollick'}
    ]

    // Added after the tutorial
    React.useEffect(() => {
        if (isFocused) {
            dispatch(setActiveDrawerRoute("explorepage"))            
        }
    }, [isFocused])


    return (
        <>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{paddingLeft: 16, paddingTop: 10, flexGrow: 0, backgroundColor: appColor.main_bg}}>
            {
                categories.map((category, index) => (
                    <View key={category} style={{backgroundColor: index === 0 ? appColor.bold_text : appColor.line_color, paddingHorizontal: 14, marginRight: 10, paddingVertical: 9, borderRadius: 999}}>
                        <Text style={{color: index === 0 ? appColor.inverseBlackWhite : appColor.bold_text, fontSize: 14, fontWeight: '600'}}>{category}</Text>
                    </View>
                ))
            }
        </ScrollView>
        <CustomView>

            <View style={{padding: 16}}>

                <View style={{marginBottom: 8}}>
                    <Text style={{fontSize: 30, fontWeight: '700', color: appColor.bold_text}}>Featured GPTs</Text>
                </View>
                <View style={{marginBottom: 18}}>
                    <Text style={{fontSize: 15, color: appColor.text_color}}>Curated picks for this week, optimized for your workflow.</Text>
                </View>
                {
                    cards.map((card, index) => (
                        <View key={card.title} style={{marginBottom: 10}}>
                            <View style={{flexDirection: 'row', alignItems: 'center', padding: 14, backgroundColor: appColor.highlight_bg, borderRadius: 16, borderWidth: 1, borderColor: appColor.line_color}}>
                                <View style={{width: 54, height: 54, marginRight: 14, borderRadius: 16, backgroundColor: index % 2 === 0 ? appColor.secondary : appColor.primary}} />
                                <View style={{flex: 1}}>
                                    <View><Text style={{fontSize: 17, marginBottom: 5, fontWeight: '700', color: appColor.bold_text}}>{card.title}</Text></View>
                                    <View style={{marginBottom: 6}}>
                                        <Text style={{color: appColor.bold_text, fontSize: 14}}>{card.description}</Text>
                                    </View>
                                    <View>
                                        <Text style={{color: appColor.text_color, fontSize: 13}}>{card.by}</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    ))
                }

            </View>
        </CustomView>
        </>
    )
})

export default ExplorePage