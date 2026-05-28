import { db } from '../firebase';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';

export const saveUserProfile = async (uid, userData) => {
  const userRef = doc(db, 'users', uid);
  await setDoc(userRef, userData, { merge: true });
};

export const getUserProfile = async (uid) => {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);
  if (userSnap.exists()) {
    return userSnap.data();
  }
  return null;
};

export const getDonorProfile = async (uid) => {
  const donorRef = doc(db, 'donors', uid);
  const donorSnap = await getDoc(donorRef);
  if (donorSnap.exists()) {
    return donorSnap.data();
  }
  return null;
};

export const updateDonorAvailability = async (uid, availability) => {
  const donorRef = doc(db, 'donors', uid);
  await updateDoc(donorRef, {
    availability: availability,
    lastUpdated: new Date(),
  });
};