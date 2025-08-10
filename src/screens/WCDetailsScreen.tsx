import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  Linking,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  Chip,
  Divider,
  ActivityIndicator,
} from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import StarRating from 'react-native-star-rating-widget';

import { RootStackParamList, WC, Comment } from '../types';
import { StorageService } from '../services/storage';
import { colors } from '../constants/theme';

type WCDetailsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'WCDetails'>;
type WCDetailsScreenRouteProp = RouteProp<RootStackParamList, 'WCDetails'>;

const WCDetailsScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<WCDetailsScreenNavigationProp>();
  const route = useRoute<WCDetailsScreenRouteProp>();
  const { wcId } = route.params;

  const [wc, setWC] = useState<WC | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWCData();
  }, [wcId]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadComments);
    return unsubscribe;
  }, [navigation, wcId]);

  const loadWCData = async () => {
    try {
      const wcData = await StorageService.getWCById(wcId);
      if (wcData) {
        setWC(wcData);
        await loadComments();
      } else {
        Alert.alert(t('common.error'), 'WC not found');
        navigation.goBack();
      }
    } catch (error) {
      console.error('Error loading WC:', error);
      Alert.alert(t('common.error'), 'Failed to load WC details');
    } finally {
      setLoading(false);
    }
  };

  const loadComments = async () => {
    try {
      const commentsData = await StorageService.getComments(wcId);
      setComments(commentsData);
    } catch (error) {
      console.error('Error loading comments:', error);
    }
  };

  const openDirections = () => {
    if (!wc) return;
    
    const url = `https://www.google.com/maps/dir/?api=1&destination=${wc.latitude},${wc.longitude}`;
    Linking.openURL(url).catch(() => {
      Alert.alert(t('common.error'), 'Could not open directions');
    });
  };

  const shareWC = () => {
    if (!wc) return;
    
    Alert.alert(
      t('wcDetails.share'),
      `${wc.name}\nRating: ${wc.rating.toFixed(1)}/5\nLocation: ${wc.latitude.toFixed(6)}, ${wc.longitude.toFixed(6)}`
    );
  };

  const navigateToComments = () => {
    navigation.navigate('Comments', { wcId });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.darkBlue} />
        <Text style={styles.loadingText}>{t('common.loading')}</Text>
      </View>
    );
  }

  if (!wc) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>WC not found</Text>
      </View>
    );
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card style={styles.card}>
        {wc.image && (
          <Card.Cover
            source={{ uri: wc.image }}
            style={styles.image}
            resizeMode="cover"
          />
        )}
        
        <Card.Content style={styles.cardContent}>
          <Text variant="headlineSmall" style={styles.title}>
            {wc.name}
          </Text>

          <View style={styles.ratingContainer}>
            <StarRating
              rating={wc.rating}
              onChange={() => {}} // Read-only
              starSize={25}
              color={colors.darkBlue}
              starStyle={styles.star}
            />
            <Text style={styles.ratingText}>
              {wc.rating.toFixed(1)}/5
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Chip
              icon="map-marker"
              style={styles.chip}
              textStyle={styles.chipText}
            >
              {wc.latitude.toFixed(4)}, {wc.longitude.toFixed(4)}
            </Chip>
            <Chip
              icon="calendar"
              style={styles.chip}
              textStyle={styles.chipText}
            >
              {formatDate(wc.createdAt)}
            </Chip>
          </View>

          {wc.description && (
            <View style={styles.descriptionContainer}>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                {t('wcDetails.description')}
              </Text>
              <Text style={styles.description}>{wc.description}</Text>
            </View>
          )}

          <Divider style={styles.divider} />

          <View style={styles.commentsSection}>
            <View style={styles.commentHeader}>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                {t('wcDetails.comments')} ({comments.length})
              </Text>
              <Button
                mode="outlined"
                onPress={navigateToComments}
                style={styles.addCommentButton}
              >
                {t('wcDetails.addComment')}
              </Button>
            </View>

            {comments.length > 0 ? (
              <View style={styles.recentComments}>
                {comments.slice(0, 3).map((comment) => (
                  <View key={comment.id} style={styles.commentItem}>
                    <View style={styles.commentHeader}>
                      <Text style={styles.commentAuthor}>{comment.author}</Text>
                      <View style={styles.commentRating}>
                        <StarRating
                          rating={comment.rating}
                          onChange={() => {}}
                          starSize={15}
                          color={colors.darkBlue}
                        />
                      </View>
                    </View>
                    <Text style={styles.commentText}>{comment.text}</Text>
                    <Text style={styles.commentDate}>
                      {formatDate(comment.createdAt)}
                    </Text>
                  </View>
                ))}
                {comments.length > 3 && (
                  <Button mode="text" onPress={navigateToComments}>
                    View all {comments.length} comments
                  </Button>
                )}
              </View>
            ) : (
              <Text style={styles.noComments}>
                {t('comments.noComments')}
              </Text>
            )}
          </View>

          <View style={styles.actionButtons}>
            <Button
              mode="contained"
              onPress={openDirections}
              icon="directions"
              style={styles.actionButton}
            >
              {t('wcDetails.directions')}
            </Button>
            <Button
              mode="outlined"
              onPress={shareWC}
              icon="share"
              style={styles.actionButton}
            >
              {t('wcDetails.share')}
            </Button>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  content: {
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    color: colors.darkBlue,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: colors.error,
  },
  card: {
    backgroundColor: colors.white,
  },
  image: {
    height: 200,
  },
  cardContent: {
    padding: 16,
  },
  title: {
    marginBottom: 12,
    color: colors.darkBlue,
    textAlign: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  star: {
    marginHorizontal: 1,
  },
  ratingText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.darkBlue,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  chip: {
    backgroundColor: colors.lightCyan,
  },
  chipText: {
    color: colors.darkBlue,
    fontSize: 12,
  },
  descriptionContainer: {
    marginBottom: 16,
  },
  sectionTitle: {
    marginBottom: 8,
    color: colors.darkBlue,
    fontWeight: 'bold',
  },
  description: {
    color: colors.gray,
    lineHeight: 20,
  },
  divider: {
    marginVertical: 16,
    backgroundColor: colors.lightGray,
  },
  commentsSection: {
    marginBottom: 20,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  addCommentButton: {
    borderColor: colors.darkBlue,
  },
  recentComments: {
    marginTop: 8,
  },
  commentItem: {
    backgroundColor: colors.lightGray,
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
  },
  commentAuthor: {
    fontWeight: 'bold',
    color: colors.darkBlue,
  },
  commentRating: {
    marginLeft: 8,
  },
  commentText: {
    marginVertical: 4,
    color: colors.black,
  },
  commentDate: {
    fontSize: 12,
    color: colors.gray,
  },
  noComments: {
    textAlign: 'center',
    color: colors.gray,
    fontStyle: 'italic',
    marginTop: 8,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
});

export default WCDetailsScreen;