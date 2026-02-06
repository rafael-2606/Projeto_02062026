import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, Text, View, FlatList, TouchableOpacity, Image, 
  SafeAreaView, StatusBar, Switch, ScrollView, TextInput, 
  Alert, Dimensions, Platform, UIManager, LayoutAnimation, ImageBackground
} from 'react-native';

// --- ENABLE ANIMATIONS ON ANDROID ---
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// --- MOCK DATA GENERATOR (50+ ITEMS) ---
const CATEGORIES = ['Burgers', 'Sushi', 'Pizza', 'Drinks', 'Desserts'];
const IMAGES = {
  Burgers: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
  Sushi: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800',
  Pizza: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800',
  Drinks: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800',
  Desserts: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800'
};

const generateMenu = () => {
  let items = [];
  let idCounter = 1;
  CATEGORIES.forEach(cat => {
    for (let i = 1; i <= 12; i++) { // 12 items per category = 60 items total
      items.push({
        id: idCounter.toString(),
        category: cat,
        title: `${cat} Premium Selection #${i}`,
        description: `An exquisite preparation of ${cat.toLowerCase()} with imported ingredients and chefs special touch.`,
        price: (Math.random() * (40 - 15) + 15).toFixed(2), // Random price 15-40
        rating: (Math.random() * (5 - 3.5) + 3.5).toFixed(1),
        image: IMAGES[cat],
        calories: Math.floor(Math.random() * 500 + 200) + ' kcal'
      });
      idCounter++;
    }
  });
  return items;
};

const FULL_MENU = generateMenu();

// --- MAIN COMPONENT ---
export default function App() {
  // Navigation State: 'LOGIN' | 'HOME' | 'MENU' | 'DETAILS' | 'SETTINGS'
  const [screen, setScreen] = useState('LOGIN');
  const [user, setUser] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  
  // Settings State
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: true,
    location: true,
    biometrics: false
  });

  // Animation Helper
  const changeScreen = (newScreen) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setScreen(newScreen);
  };

  const handleLogin = (username) => {
    // Simulating API Call
    setTimeout(() => {
      setUser({ name: username || 'Guest', email: 'guest@vip.com' });
      changeScreen('HOME');
    }, 1000);
  };

  const handleLogout = () => {
    setUser(null);
    changeScreen('LOGIN');
  };

  // --- RENDER CONTROLLER ---
  const renderScreen = () => {
    switch (screen) {
      case 'LOGIN': return <LoginScreen onLogin={handleLogin} />;
      case 'HOME': return <HomeScreen onNavigate={changeScreen} user={user} />;
      case 'MENU': return <MenuScreen onNavigate={changeScreen} onItemPress={(item) => { setSelectedItem(item); changeScreen('DETAILS'); }} />;
      case 'DETAILS': return <DetailsScreen item={selectedItem} onBack={() => changeScreen('MENU')} />;
      case 'SETTINGS': return <SettingsScreen settings={settings} setSettings={setSettings} onBack={() => changeScreen('HOME')} onLogout={handleLogout} />;
      default: return <LoginScreen onLogin={handleLogin} />;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: settings.darkMode ? '#0f0f0f' : '#f5f5f5' }]}>
      <StatusBar barStyle={settings.darkMode ? "light-content" : "dark-content"} />
      {renderScreen()}
    </View>
  );
}

// ================= SCREENS =================

// 1. LOGIN SCREEN (Sophisticated)
const LoginScreen = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePress = () => {
    setLoading(true);
    onLogin(email);
  };

  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200' }} 
      style={styles.loginBackground}
    >
      <View style={styles.loginOverlay}>
        <View style={styles.loginContainer}>
          <Text style={styles.loginBrand}>LUXE BISTRO</Text>
          <Text style={styles.loginSubtitle}>Fine Dining & Delivery</Text>
          
          <View style={styles.inputContainer}>
            <TextInput 
              style={styles.input} 
              placeholder="Email Address" 
              placeholderTextColor="#aaa"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
            />
          </View>
          
          <View style={styles.inputContainer}>
            <TextInput 
              style={styles.input} 
              placeholder="Password" 
              placeholderTextColor="#aaa" 
              secureTextEntry
            />
          </View>

          <TouchableOpacity style={styles.loginButton} onPress={handlePress}>
            <Text style={styles.loginButtonText}>{loading ? "AUTHENTICATING..." : "SIGN IN"}</Text>
          </TouchableOpacity>
          
          <Text style={styles.loginFooter}>Forgot Password? • Create Account</Text>
        </View>
      </View>
    </ImageBackground>
  );
};

// 2. HOME SCREEN (Dashboard)
const HomeScreen = ({ onNavigate, user }) => {
  return (
    <SafeAreaView style={{flex: 1}}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Good Evening,</Text>
            <Text style={styles.userName}>{user?.name}</Text>
          </View>
          <TouchableOpacity onPress={() => onNavigate('SETTINGS')}>
            <View style={styles.avatarPlaceholder}><Text style={styles.avatarText}>{user?.name[0]}</Text></View>
          </TouchableOpacity>
        </View>

        {/* Hero Banner */}
        <View style={styles.heroCard}>
          <ImageBackground 
            source={{uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800'}} 
            style={styles.heroImage} 
            imageStyle={{borderRadius: 20}}
          >
            <View style={styles.heroOverlay}>
              <Text style={styles.heroTitle}>30% OFF</Text>
              <Text style={styles.heroSubtitle}>On all Gourmet Burgers today.</Text>
            </View>
          </ImageBackground>
        </View>

        {/* Categories */}
        <Text style={styles.sectionTitle}>Explore Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          {CATEGORIES.map((cat, index) => (
            <TouchableOpacity key={index} style={styles.catCard} onPress={() => onNavigate('MENU')}>
              <Image source={{uri: IMAGES[cat]}} style={styles.catImage} />
              <Text style={styles.catText}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Quick Actions */}
        <TouchableOpacity style={styles.bigButton} onPress={() => onNavigate('MENU')}>
          <Text style={styles.bigButtonTitle}>BROWSE FULL MENU</Text>
          <Text style={styles.bigButtonSub}>Over 50 exclusive dishes →</Text>
        </TouchableOpacity>

      </ScrollView>
      <BottomNav active="Home" onNavigate={onNavigate} />
    </SafeAreaView>
  );
};

// 3. MENU SCREEN (List 50+ items)
const MenuScreen = ({ onNavigate, onItemPress }) => {
  const [activeCat, setActiveCat] = useState('Burgers');
  const [search, setSearch] = useState('');

  const filteredData = FULL_MENU.filter(item => 
    item.category === activeCat && 
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={styles.menuHeader}>
        <Text style={styles.screenTitle}>Menu</Text>
        <TextInput 
          style={styles.searchBar} 
          placeholder="Search for dishes..." 
          placeholderTextColor="#666"
          onChangeText={setSearch}
        />
      </View>

      {/* Categories Tabs */}
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 10}}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity 
              key={cat} 
              style={[styles.tab, activeCat === cat && styles.activeTab]}
              onPress={() => setActiveCat(cat)}
            >
              <Text style={[styles.tabText, activeCat === cat && styles.activeTabText]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList 
        data={filteredData}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listPadding}
        initialNumToRender={6}
        renderItem={({item}) => (
          <View style={styles.menuItem}>
            <Image source={{uri: item.image}} style={styles.menuItemImage} />
            <View style={styles.menuItemContent}>
              <Text style={styles.menuItemTitle}>{item.title}</Text>
              <Text style={styles.menuItemDesc} numberOfLines={2}>{item.description}</Text>
              <Text style={styles.menuItemPrice}>${item.price}</Text>
            </View>
            
            {/* BUTTON RIGHT ALIGNED - SOPHISTICATED */}
            <TouchableOpacity style={styles.addButton} onPress={() => onItemPress(item)}>
              <Text style={styles.addButtonText}>View</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <BottomNav active="Menu" onNavigate={onNavigate} />
    </SafeAreaView>
  );
};

// 4. DETAILS SCREEN (Immersive & Customization)
const DetailsScreen = ({ item, onBack }) => {
  const [extras, setExtras] = useState({ spicy: false, cheese: false, sauce: false });

  const toggle = (k) => setExtras(prev => ({...prev, [k]: !prev[k]}));

  return (
    <View style={styles.container}>
      <ScrollView stickyHeaderIndices={[0]}>
        {/* Parallax Header Simulation */}
        <View style={styles.detailHeaderAbs}>
          <TouchableOpacity onPress={onBack} style={styles.backBtnCircle}>
             <Text style={styles.backBtnArrow}>←</Text>
          </TouchableOpacity>
        </View>

        <Image source={{uri: item.image}} style={styles.detailHero} />

        <View style={styles.detailBody}>
          <View style={styles.pillRow}>
            <Text style={styles.pill}>{item.category}</Text>
            <Text style={styles.pill}>⭐ {item.rating}</Text>
            <Text style={styles.pill}>🔥 {item.calories}</Text>
          </View>

          <Text style={styles.detailTitle}>{item.title}</Text>
          <Text style={styles.detailPriceLg}>${item.price}</Text>
          
          <Text style={styles.sectionHeader}>Description</Text>
          <Text style={styles.detailText}>{item.description}</Text>

          <Text style={styles.sectionHeader}>Customization</Text>
          <View style={styles.optionsBox}>
            <OptionRow label="Extra Spicy" val={extras.spicy} onToggle={() => toggle('spicy')} />
            <OptionRow label="Double Cheese" val={extras.cheese} onToggle={() => toggle('cheese')} />
            <OptionRow label="Special Sauce" val={extras.sauce} onToggle={() => toggle('sauce')} />
          </View>
          
          <View style={{height: 100}} /> 
        </View>
      </ScrollView>

      {/* Sticky Bottom Button */}
      <View style={styles.stickyFooter}>
        <TouchableOpacity 
          style={styles.orderButton} 
          onPress={() => Alert.alert('Added to Cart', `${item.title} added successfully.`)}
        >
          <Text style={styles.orderButtonText}>ADD TO ORDER • ${item.price}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// 5. SETTINGS SCREEN
const SettingsScreen = ({ settings, setSettings, onBack, onLogout }) => {
  const toggle = (key) => setSettings(prev => ({...prev, [key]: !prev[key]}));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.menuHeader}>
        <TouchableOpacity onPress={onBack}><Text style={styles.backLink}>Close</Text></TouchableOpacity>
        <Text style={styles.screenTitle}>Settings</Text>
        <View style={{width: 40}} />
      </View>

      <ScrollView contentContainerStyle={styles.settingsScroll}>
        <Text style={styles.settingSection}>PREFERENCES</Text>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Push Notifications</Text>
          <Switch value={settings.notifications} onValueChange={() => toggle('notifications')} trackColor={{true: '#D4AF37'}} />
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Dark Mode (Immersive)</Text>
          <Switch value={settings.darkMode} onValueChange={() => toggle('darkMode')} trackColor={{true: '#D4AF37'}} />
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Location Services</Text>
          <Switch value={settings.location} onValueChange={() => toggle('location')} trackColor={{true: '#D4AF37'}} />
        </View>

        <Text style={styles.settingSection}>ACCOUNT</Text>
        <SettingLink label="Edit Profile" />
        <SettingLink label="Payment Methods" />
        <SettingLink label="Order History" />

        <Text style={styles.settingSection}>SUPPORT</Text>
        <SettingLink label="Help Center" />
        <SettingLink label="Privacy Policy" />

        <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
        
        <Text style={styles.versionText}>Version 2.4.0 (Build 50) • Luxe Bistro Inc.</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

// ================= HELPERS =================

const BottomNav = ({ active, onNavigate }) => (
  <View style={styles.navBar}>
    <NavBtn title="Home" icon="🏠" active={active === 'Home'} onPress={() => onNavigate('HOME')} />
    <NavBtn title="Menu" icon="🍽️" active={active === 'Menu'} onPress={() => onNavigate('MENU')} />
    <NavBtn title="Settings" icon="⚙️" active={active === 'Settings'} onPress={() => onNavigate('SETTINGS')} />
  </View>
);

const NavBtn = ({ title, icon, active, onPress }) => (
  <TouchableOpacity style={styles.navBtn} onPress={onPress}>
    <Text style={{fontSize: 20, opacity: active ? 1 : 0.4}}>{icon}</Text>
    <Text style={[styles.navText, {color: active ? '#D4AF37' : '#666'}]}>{title}</Text>
  </TouchableOpacity>
);

const OptionRow = ({ label, val, onToggle }) => (
  <View style={styles.switchRow}>
    <Text style={styles.switchLabel}>{label}</Text>
    <Switch value={val} onValueChange={onToggle} trackColor={{true: '#D4AF37'}} />
  </View>
);

const SettingLink = ({ label }) => (
  <TouchableOpacity style={styles.settingRowLink}>
    <Text style={styles.settingLabel}>{label}</Text>
    <Text style={styles.chevron}>›</Text>
  </TouchableOpacity>
);

// ================= STYLES (DARK THEME FOCUS) =================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  
  // Login
  loginBackground: { flex: 1, justifyContent: 'center' },
  loginOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'center', padding: 30 },
  loginContainer: { width: '100%' },
  loginBrand: { fontSize: 40, fontWeight: '900', color: '#D4AF37', textAlign: 'center', marginBottom: 5, letterSpacing: 3 },
  loginSubtitle: { fontSize: 16, color: '#ccc', textAlign: 'center', marginBottom: 40, fontStyle: 'italic' },
  inputContainer: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 10, marginBottom: 15, paddingHorizontal: 15, borderWidth: 1, borderColor: '#333' },
  input: { height: 50, color: '#fff', fontSize: 16 },
  loginButton: { backgroundColor: '#D4AF37', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  loginButtonText: { color: '#000', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
  loginFooter: { color: '#888', textAlign: 'center', marginTop: 20, fontSize: 13 },

  // Home
  scrollContent: { paddingBottom: 100 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, marginTop: 10 },
  greeting: { fontSize: 16, color: '#888' },
  userName: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  avatarPlaceholder: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#333', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#D4AF37' },
  avatarText: { color: '#D4AF37', fontWeight: 'bold' },
  heroCard: { margin: 20, height: 180, borderRadius: 20, overflow: 'hidden' },
  heroImage: { width: '100%', height: '100%' },
  heroOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', padding: 20 },
  heroTitle: { color: '#D4AF37', fontSize: 32, fontWeight: '900' },
  heroSubtitle: { color: '#fff', fontSize: 16, marginTop: 5 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginLeft: 20, marginBottom: 15 },
  catScroll: { paddingLeft: 20 },
  catCard: { marginRight: 15, alignItems: 'center' },
  catImage: { width: 70, height: 70, borderRadius: 35, borderWidth: 2, borderColor: '#333' },
  catText: { color: '#ccc', marginTop: 8, fontSize: 12 },
  bigButton: { margin: 20, backgroundColor: '#222', padding: 25, borderRadius: 15, borderWidth: 1, borderColor: '#333', alignItems: 'center' },
  bigButtonTitle: { color: '#D4AF37', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },
  bigButtonSub: { color: '#666', marginTop: 5 },

  // Menu
  menuHeader: { padding: 20, paddingTop: 10 },
  screenTitle: { fontSize: 30, fontWeight: 'bold', color: '#fff' },
  searchBar: { backgroundColor: '#222', borderRadius: 8, padding: 10, color: '#fff', marginTop: 15 },
  tab: { paddingVertical: 8, paddingHorizontal: 20, borderRadius: 20, backgroundColor: '#222', marginRight: 10, borderWidth: 1, borderColor: '#333' },
  activeTab: { backgroundColor: '#D4AF37', borderColor: '#D4AF37' },
  tabText: { color: '#888' },
  activeTabText: { color: '#000', fontWeight: 'bold' },
  listPadding: { padding: 20, paddingBottom: 100 },
  menuItem: { flexDirection: 'row', backgroundColor: '#1E1E1E', borderRadius: 15, marginBottom: 15, padding: 10, overflow: 'hidden' },
  menuItemImage: { width: 80, height: 80, borderRadius: 10 },
  menuItemContent: { flex: 1, paddingHorizontal: 12, justifyContent: 'center' },
  menuItemTitle: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  menuItemDesc: { color: '#888', fontSize: 12, marginTop: 4 },
  menuItemPrice: { color: '#D4AF37', fontWeight: 'bold', marginTop: 5 },
  addButton: { justifyContent: 'center', alignItems: 'center', paddingHorizontal: 15, backgroundColor: '#333', borderRadius: 8, height: 40, alignSelf: 'center' },
  addButtonText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },

  // Details
  detailHeaderAbs: { position: 'absolute', top: 40, left: 20, zIndex: 10 },
  backBtnCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  backBtnArrow: { color: '#fff', fontSize: 24, marginTop: -2 },
  detailHero: { width: '100%', height: 350 },
  detailBody: { backgroundColor: '#121212', borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -40, padding: 25 },
  pillRow: { flexDirection: 'row', marginBottom: 15 },
  pill: { backgroundColor: '#222', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 5, color: '#888', fontSize: 12, marginRight: 10, overflow: 'hidden' },
  detailTitle: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  detailPriceLg: { fontSize: 24, color: '#D4AF37', fontWeight: 'bold', marginVertical: 10 },
  detailText: { color: '#aaa', lineHeight: 22, fontSize: 15 },
  optionsBox: { marginTop: 10, backgroundColor: '#1E1E1E', borderRadius: 15, padding: 10 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#333', paddingHorizontal: 10 },
  switchLabel: { color: '#fff', fontSize: 16 },
  stickyFooter: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: 'rgba(18,18,18,0.9)', borderTopWidth: 1, borderTopColor: '#333' },
  orderButton: { backgroundColor: '#D4AF37', padding: 18, borderRadius: 15, alignItems: 'center' },
  orderButtonText: { color: '#000', fontWeight: '900', fontSize: 16, letterSpacing: 1 },

  // Settings
  settingsScroll: { padding: 20 },
  settingSection: { color: '#666', fontWeight: 'bold', marginTop: 25, marginBottom: 10, fontSize: 13, letterSpacing: 1 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#222' },
  settingRowLink: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: '#222' },
  settingLabel: { color: '#fff', fontSize: 16 },
  chevron: { color: '#666', fontSize: 20 },
  logoutBtn: { marginTop: 40, padding: 15, borderWidth: 1, borderColor: '#ef5350', borderRadius: 10, alignItems: 'center' },
  logoutText: { color: '#ef5350', fontWeight: 'bold' },
  versionText: { textAlign: 'center', color: '#444', marginTop: 30, fontSize: 12 },

  // Navbar
  navBar: { flexDirection: 'row', height: 70, backgroundColor: '#1E1E1E', borderTopWidth: 1, borderTopColor: '#333', justifyContent: 'space-around', alignItems: 'center', paddingBottom: 10 },
  navBtn: { alignItems: 'center' },
  navText: { fontSize: 10, marginTop: 4 },
  backLink: { color: '#D4AF37', fontSize: 16 },
});