import appleAuth from '@invertase/react-native-apple-authentication';
import { AppleAuthProvider, getAuth, GoogleAuthProvider, signInWithCredential } from '@react-native-firebase/auth';
import { GoogleSignin, isSuccessResponse } from '@react-native-google-signin/google-signin';
import { showToast } from '../../../shared/utils/toastConfig';



export const auth = getAuth();

export const signInWithGoogle = async () => {
    try {
        await GoogleSignin.revokeAccess().catch(_err => { })
        await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
        const signInResponse = await GoogleSignin.signIn();
        if (isSuccessResponse(signInResponse)) {
            const googleCredential = GoogleAuthProvider.credential(signInResponse?.data?.idToken);
            const userCred = await signInWithCredential(auth, googleCredential);
            return { success: true, user: userCred.user, idToken: signInResponse?.data?.idToken };
        } else {
            return { success: false, error: signInResponse }
        }
    } catch (error: any) {
        return { success: false, error, code: error?.code };
    }
};

export const signinWithApple = async () => {
    try {

        const appleAuthRequestResponse = await appleAuth.performRequest({
            requestedOperation: appleAuth.Operation.LOGIN,
            requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
        });

        if (!appleAuthRequestResponse.identityToken) {
            showToast('error', 'Apple Sign-In failed - no identify token returned');
            return { success: false, error: 'No Identify Token Returned' };
        }

        const { identityToken, nonce, fullName } = appleAuthRequestResponse;
        const appleCredential = AppleAuthProvider.credential(identityToken, nonce);
        const full_name = fullName?.givenName + ' ' + fullName?.familyName
        const nick_name = fullName?.nickname ?? ''

        const userCred = await signInWithCredential(auth, appleCredential)
        return { success: true, user: userCred.user, idToken: identityToken, full_name, nick_name };

    } catch (error: any) {
        return { success: false, error, code: error?.code };
    }
};
