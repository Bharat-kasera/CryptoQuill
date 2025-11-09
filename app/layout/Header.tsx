import React from 'react';
import { 
    View, 
    Text, 
    StyleSheet,
    TouchableOpacity
} from 'react-native';
import { useNavigation, useTheme } from '@react-navigation/native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import { FONTS } from '../constants/theme';

type Props = {
    title : string,
    leftIcon ?: string,
    leftAction ?: any,
}

const Header = ({title, leftIcon, leftAction} : Props) => {

    const theme = useTheme();
    const { colors } : {colors : any} = theme;

    const navigation = useNavigation();

    return (
        <View
            style={{
                shadowColor: "#000",
                shadowOffset: {
                width: 0,
                height: 0,
                },
                shadowOpacity: theme.dark ? 0 : .1,
                shadowRadius: 5,
            }}
        >
            <View
                style={[styles.header,{
                    backgroundColor: theme.dark ? 'rgba(255,255,255,.1)' : '#fff',
                }]}
                >
                {leftIcon === 'back' && 
                    <TouchableOpacity 
                    onPress={() => leftAction ? leftAction() : navigation.goBack()}
                    style={styles.actionBtn}
                    >
                        <FeatherIcon size={24} color={colors.title} name='chevron-left'/>
                    </TouchableOpacity>
                }
                <Text style={[styles.title,{color:colors.title}]}>{title}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    header : {
        height:45,
        backgroundColor:'rgba(255,255,255,.1)',
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'center',
    },
    title : {
        fontSize:15,
        ...FONTS.fontBaseMedium,
    },
    actionBtn : {
        height: 45,
        width: 45,
        alignItems:'center',
        justifyContent : 'center',
        position:'absolute',
        left:0,
        top:0,
    }
})

export default Header;