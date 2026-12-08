import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import AppButton from '@/views/components/ui/AppButton';
import AppInput from '@/views/components/ui/AppInput';
import IconButton from '@/views/components/ui/IconButton';
import Screen from '@/views/components/ui/Screen';
import useSignUpViewModel from '@/viewmodels/useSignUpViewModel';

const CONTENT = { flexGrow: 1, paddingHorizontal: 24, paddingBottom: 24 };

export default function SignUpScreen({ navigation }) {
  const { values, errors, change, submit } = useSignUpViewModel();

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
          <View className="flex-row pt-2">
            <IconButton name="arrow-back" label="Go back" onPress={() => navigation.goBack()} />
          </View>

          <Text className="mt-6 text-3xl font-bold text-ink">Create your account</Text>
          <Text className="mt-2 text-base text-ink-secondary">
            Save your favorites and playlists in one place.
          </Text>

          <AppInput
            className="mt-8"
            label="Name"
            value={values.name}
            onChangeText={(value) => change('name', value)}
            error={errors.name}
            placeholder="Your name"
            autoCapitalize="words"
            autoComplete="name"
            textContentType="name"
            returnKeyType="next"
          />
          <AppInput
            className="mt-4"
            label="Email"
            value={values.email}
            onChangeText={(value) => change('email', value)}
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
            value={values.password}
            onChangeText={(value) => change('password', value)}
            error={errors.password}
            placeholder="At least 8 characters"
            secure
            autoCapitalize="none"
            textContentType="newPassword"
            returnKeyType="next"
          />
          <AppInput
            className="mt-4"
            label="Confirm password"
            value={values.confirmation}
            onChangeText={(value) => change('confirmation', value)}
            error={errors.confirmation}
            placeholder="Repeat your password"
            secure
            autoCapitalize="none"
            textContentType="newPassword"
            returnKeyType="done"
            onSubmitEditing={submit}
          />

          <AppButton className="mt-8" label="Create account" onPress={submit} />

          <View className="mt-6 flex-row items-center justify-center">
            <Text className="text-base text-ink-secondary">Already have an account? </Text>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel="Sign in"
              onPress={() => navigation.goBack()}
              hitSlop={8}
              className="active:opacity-70"
            >
              <Text className="text-base font-semibold text-accent">Sign in</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
