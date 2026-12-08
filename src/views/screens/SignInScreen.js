import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppButton from '@/views/components/ui/AppButton';
import AppInput from '@/views/components/ui/AppInput';
import Screen from '@/views/components/ui/Screen';
import useSignInViewModel from '@/viewmodels/useSignInViewModel';
import { theme } from '@/utils/theme';

const CONTENT = {
  flexGrow: 1,
  justifyContent: 'center',
  paddingHorizontal: 24,
  paddingBottom: 24,
};

export default function SignInScreen({ navigation }) {
  const { email, password, errors, changeEmail, changePassword, submit } = useSignInViewModel();

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={CONTENT}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="h-14 w-14 items-center justify-center rounded-2xl bg-accent">
            <Ionicons name="musical-notes" size={28} color={theme.onAccent} />
          </View>
          <Text className="mt-6 text-3xl font-bold text-ink">Welcome back</Text>
          <Text className="mt-2 text-base text-ink-secondary">
            Sign in to pick up where you left off.
          </Text>

          <AppInput
            className="mt-8"
            label="Email"
            value={email}
            onChangeText={changeEmail}
            error={errors.email}
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            textContentType="emailAddress"
            returnKeyType="next"
          />
          <AppInput
            className="mt-4"
            label="Password"
            value={password}
            onChangeText={changePassword}
            error={errors.password}
            placeholder="Your password"
            secure
            autoCapitalize="none"
            autoComplete="password"
            textContentType="password"
            returnKeyType="done"
            onSubmitEditing={submit}
          />

          <AppButton className="mt-8" label="Sign in" onPress={submit} />

          <View className="mt-6 flex-row items-center justify-center">
            <Text className="text-base text-ink-secondary">New here? </Text>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel="Create an account"
              onPress={() => navigation.navigate('SignUp')}
              hitSlop={8}
              className="active:opacity-70"
            >
              <Text className="text-base font-semibold text-accent">Create an account</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
