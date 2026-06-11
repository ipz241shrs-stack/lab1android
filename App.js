import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Platform, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Tab = createMaterialTopTabNavigator();

const Footer = () => (
    <View style={styles.footer}>
        <Text style={styles.footerText}>Шпак Роман Сергійович, ІПЗ24-1(2)</Text>
    </View>
);

const HomeScreen = () => {
    const news = [
        {
            title: 'Опубліковано розклад сесії',
            date: '18 Квітня 2026',
            text: 'В особистих кабінетах студентів з\'явився розклад заліково-екзаменаційної сесії. Перевірте дати здачі лабораторних робіт.'
        },
        {
            title: 'Хакатон з мобільної розробки',
            date: '15 Квітня 2026',
            text: 'Запрошуємо студентів ІПЗ взяти участь у весняному хакатоні. Головний приз — стажування в IT-компанії.'
        },
        {
            title: 'Набір на курси англійської',
            date: '10 Квітня 2026',
            text: 'Розпочато набір у групи для підготовки до рівня B2. Заняття проходитимуть двічі на тиждень онлайн.'
        },
        {
            title: 'Зустріч з роботодавцями',
            date: '05 Квітня 2026',
            text: 'У середу відбудеться ярмарок вакансій. Будуть представники великих рітейл-мереж та IT-компаній.'
        },
        {
            title: 'Оновлення бібліотеки',
            date: '02 Квітня 2026',
            text: 'До читального залу надійшла нова література з вивчення сучасних фреймворків: React, Vue та Angular.'
        }
    ];

    return (
        <View style={styles.container}>
            <ScrollView style={styles.content}>
                {news.map((item, index) => (
                    <View key={index} style={styles.newsItem}>
                        <Text style={styles.newsTitle}>{item.title}</Text>
                        <Text style={styles.newsDate}>{item.date}</Text>
                        <Text style={styles.newsText}>{item.text}</Text>
                    </View>
                ))}
            </ScrollView>
            <Footer />
        </View>
    );
};

const GalleryScreen = () => {
    const photos = Array(10).fill(null);

    return (
        <View style={styles.container}>
            <ScrollView style={styles.content}>
                <View style={styles.galleryGrid}>
                    {photos.map((_, index) => (
                        <View key={index} style={styles.photoBlock} />
                    ))}
                </View>
            </ScrollView>
            <Footer />
        </View>
    );
};

const ProfileScreen = () => {
    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.formContainer}>
                <Text style={styles.formTitle}>Реєстрація</Text>

                <Text style={styles.inputLabel}>Електронна пошта</Text>
                <TextInput style={styles.input} keyboardType="email-address" autoCapitalize="none" />

                <Text style={styles.inputLabel}>Пароль</Text>
                <TextInput style={styles.input} secureTextEntry={true} />

                <Text style={styles.inputLabel}>Пароль (ще раз)</Text>
                <TextInput style={styles.input} secureTextEntry={true} />

                <Text style={styles.inputLabel}>Прізвище</Text>
                <TextInput style={styles.input} />

                <Text style={styles.inputLabel}>Ім'я</Text>
                <TextInput style={styles.input} />

                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Зареєструватися</Text>
                </TouchableOpacity>
            </ScrollView>
            <Footer />
        </View>
    );
};

export default function App() {
    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.safeArea}>
                {/* Шапка з геометрією логотипу та назвою ЗВО */}
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <View style={styles.logoPlaceholder}>
                            <View style={[styles.logoTriangle, { borderBottomColor: '#FFC107', left: 0 }]} />
                            <View style={[styles.logoTriangle, { borderBottomColor: '#F44336', left: 4 }]} />
                            <View style={[styles.logoTriangle, { borderBottomColor: '#4CAF50', left: 10 }]} />
                        </View>
                        <View>
                            <Text style={styles.headerUniversity}>ЖИТОМИРСЬКА</Text>
                            <Text style={styles.headerUniversity}>ПОЛІТЕХНІКА</Text>
                        </View>
                    </View>
                    <Text style={styles.headerAppTitle}>FirstMobileApp</Text>
                </View>

                {/* Таб-навігація адаптована під нові правила v7 */}
                <NavigationContainer>
                    <Tab.Navigator
                        screenOptions={({ route }) => ({
                            tabBarIcon: ({ color }) => {
                                let iconName;
                                if (route.name === 'Головна') iconName = 'home';
                                else if (route.name === 'Фотогалерея') iconName = 'image';
                                else if (route.name === 'Профіль') iconName = 'person';
                                return <Ionicons name={iconName} size={20} color={color} />;
                            },
                            tabBarShowIcon: true,
                            tabBarActiveTintColor: '#007AFF',
                            tabBarInactiveTintColor: 'gray',
                            tabBarLabelStyle: { fontSize: 11, textTransform: 'none', fontWeight: '500' },
                            tabBarIndicatorStyle: { backgroundColor: '#007AFF', height: 2 },
                            tabBarStyle: { backgroundColor: '#F5F5F5', elevation: 0, shadowOpacity: 0 },
                        })}
                    >
                        <Tab.Screen name="Головна" component={HomeScreen} />
                        <Tab.Screen name="Фотогалерея" component={GalleryScreen} />
                        <Tab.Screen name="Профіль" component={ProfileScreen} />
                    </Tab.Navigator>
                </NavigationContainer>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 12,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoPlaceholder: {
        width: 32,
        height: 24,
        marginRight: 10,
        position: 'relative',
    },
    logoTriangle: {
        width: 0,
        height: 0,
        backgroundColor: 'transparent',
        borderStyle: 'solid',
        borderLeftWidth: 7,
        borderRightWidth: 7,
        borderBottomWidth: 15,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        position: 'absolute',
        bottom: 2,
    },
    headerUniversity: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#1565C0',
        lineHeight: 12,
    },
    headerAppTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    newsItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    newsTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    newsDate: {
        fontSize: 12,
        color: 'gray',
        marginTop: 4,
        marginBottom: 6,
    },
    newsText: {
        fontSize: 14,
        color: '#333',
        lineHeight: 18,
    },
    galleryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        padding: 12,
    },
    photoBlock: {
        width: '48%',
        aspectRatio: 1,
        backgroundColor: '#F9F9F9',
        borderColor: '#E0E0E0',
        borderWidth: 1,
        borderRadius: 8,
        marginBottom: 15,
        elevation: 1,
    },
    formContainer: {
        padding: 20,
    },
    formTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#000',
    },
    inputLabel: {
        fontSize: 14,
        color: '#333',
        marginBottom: 5,
        fontWeight: '500',
    },
    input: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        padding: 10,
        marginBottom: 15,
        fontSize: 16,
        backgroundColor: '#FAFAFA',
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    footer: {
        paddingVertical: 12,
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
    },
    footerText: {
        fontSize: 12,
        color: '#555',
        fontStyle: 'italic',
    },
});