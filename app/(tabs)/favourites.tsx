import { Feather } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../store';
import {
    loadFavouritesForUser,
    removeFavouriteForUser,
} from '../../store/favouritesSlice';

export default function FavouritesScreen() {
  const favourites = useSelector((state: any) => state.favourites.items);
  const courses = useSelector((state: any) => state.courses.items);
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: any) => state.auth.user);

  useEffect(() => {
    const userId = user?.id || user?.username;
    if (userId) dispatch(loadFavouritesForUser(String(userId)));
  }, [dispatch, user]);

  const favCourses = courses.filter((course: any) => favourites.includes(course.id));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favourites</Text>
      {favCourses.length === 0 ? (
        <Text style={styles.empty}>No favourites yet.</Text>
      ) : (
        <FlatList
          data={favCourses}
          keyExtractor={(item: any) => item.id.toString()}
          renderItem={({ item }: { item: any }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.thumbnail }} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.courseTitle}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => dispatch(removeFavouriteForUser({ userId: String(user?.id || user?.username), id: item.id }))}
                >
                  <Feather name="star" size={24} color="#FFD700" />
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    alignSelf: 'center',
  },
  empty: {
    fontSize: 18,
    color: '#888',
    alignSelf: 'center',
    marginTop: 40,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    marginBottom: 15,
    padding: 10,
    alignItems: 'center',
    elevation: 2,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 10,
  },
  info: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: '#555',
    marginVertical: 4,
  },
  removeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  removeText: {
    marginLeft: 6,
    color: '#FFD700',
    fontWeight: 'bold',
  },
});
