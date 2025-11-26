import {View, Text, Image} from 'react-native'
import {Redirect, Tabs} from "expo-router";
import {TabBarIconProps} from "@/type";
import {images} from "@/constants"; // ✅ Add this
import cn from "clsx";

const TabBarIcon = ({ focused, icon, title }: TabBarIconProps) => (
    <View className="flex-center gap-1">
        <Image
            source={icon}
            className="size-6"
            resizeMode="contain"
            tintColor={focused ? "#FF6B2C" : "#9CA3AF"}
        />
        <Text
            className={cn(
                "text-xs font-medium",
                focused ? "text-primary" : "text-gray-400"
            )}
        >
            {title}
        </Text>
    </View>
);

const _Layout = () => {
    const isAuth = true;
    if(!isAuth) return <Redirect href="/sign-in" />

    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarShowLabel: false,
            tabBarStyle: {
                borderTopLeftRadius: 50,
                borderTopRightRadius: 50,
                marginHorizontal: 20,
                height: 80,
                position: 'absolute',
                bottom: 40,
                backgroundColor: 'white',
                shadowColor: '#1a1a1a',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 5,
                paddingTop: 10,
            }
        }}>
            <Tabs.Screen
                name='index'
                options={{
                    title: 'Home',
                    tabBarIcon: ({ focused }) => (
                        <TabBarIcon title="Home" icon={images.home} focused={focused} />
                    )
                }}
            />
            <Tabs.Screen
                name='search'
                options={{
                    title: 'Search',
                    tabBarIcon: ({ focused }) => (
                        <TabBarIcon title="Search" icon={images.search} focused={focused} />
                    )
                }}
            />
            <Tabs.Screen
                name='cart'
                options={{
                    title: 'Cart',
                    tabBarIcon: ({ focused }) => (
                        <TabBarIcon title="Cart" icon={images.bag} focused={focused} />
                    )
                }}
            />
            <Tabs.Screen
                name='profile'
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ focused }) => (
                        <TabBarIcon title="Profile" icon={images.person} focused={focused} />
                    )
                }}
            />
        </Tabs>
    );
}

export default _Layout;