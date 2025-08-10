import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  Text,
  Card,
  TextInput,
  Button,
  Divider,
  ActivityIndicator,
  FAB,
} from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import StarRating from 'react-native-star-rating-widget';

import { RootStackParamList, Comment, WC } from '../types';
import { StorageService } from '../services/storage';
import { colors } from '../constants/theme';

type CommentsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Comments'>;
type CommentsScreenRouteProp = RouteProp<RootStackParamList, 'Comments'>;

const CommentsScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<CommentsScreenNavigationProp>();
  const route = useRoute<CommentsScreenRouteProp>();
  const { wcId } = route.params;

  const [wc, setWC] = useState<WC | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(3);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, [wcId]);

  const loadData = async () => {
    try {
      const [wcData, commentsData] = await Promise.all([
        StorageService.getWCById(wcId),
        StorageService.getComments(wcId),
      ]);

      if (wcData) {
        setWC(wcData);
      } else {
        Alert.alert(t('common.error'), 'WC not found');
        navigation.goBack();
        return;
      }

      setComments(commentsData.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ));
    } catch (error) {
      console.error('Error loading data:', error);
      Alert.alert(t('common.error'), 'Failed to load comments');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitComment = async () => {
    if (!newComment.trim()) {
      Alert.alert(t('common.error'), t('comments.commentRequired'));
      return;
    }

    setSubmitting(true);

    try {
      const comment: Comment = {
        id: Date.now().toString(),
        wcId,
        text: newComment.trim(),
        rating: newRating,
        author: 'Anonymous User', // In a real app, this would be the logged-in user
        createdAt: new Date(),
      };

      await StorageService.saveComment(comment);
      
      // Reload comments and WC data (rating might have changed)
      await loadData();
      
      setNewComment('');
      setNewRating(3);
      setShowAddForm(false);
      
      Alert.alert(t('common.success'), t('comments.success'));
    } catch (error) {
      console.error('Error saving comment:', error);
      Alert.alert(t('common.error'), t('comments.error'));
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderCommentItem = (comment: Comment) => (
    <Card key={comment.id} style={styles.commentCard}>
      <Card.Content>
        <View style={styles.commentHeader}>
          <Text style={styles.commentAuthor}>{comment.author}</Text>
          <StarRating
            rating={comment.rating}
            onChange={() => {}} // Read-only
            starSize={18}
            color={colors.darkBlue}
          />
        </View>
        <Text style={styles.commentText}>{comment.text}</Text>
        <Text style={styles.commentDate}>{formatDate(comment.createdAt)}</Text>
      </Card.Content>
    </Card>
  );

  const renderAddCommentForm = () => (
    <Card style={styles.addCommentCard}>
      <Card.Content>
        <Text variant="titleMedium" style={styles.formTitle}>
          {t('comments.addComment')}
        </Text>

        <TextInput
          label={t('comments.yourComment')}
          value={newComment}
          onChangeText={setNewComment}
          mode="outlined"
          multiline
          numberOfLines={4}
          style={styles.commentInput}
          placeholder={t('comments.commentPlaceholder')}
        />

        <View style={styles.ratingContainer}>
          <Text style={styles.ratingLabel}>{t('comments.yourRating')}</Text>
          <StarRating
            rating={newRating}
            onChange={setNewRating}
            starSize={25}
            color={colors.darkBlue}
            starStyle={styles.star}
          />
        </View>

        <View style={styles.formButtons}>
          <Button
            mode="outlined"
            onPress={() => setShowAddForm(false)}
            style={styles.cancelButton}
          >
            {t('common.cancel')}
          </Button>
          <Button
            mode="contained"
            onPress={handleSubmitComment}
            loading={submitting}
            disabled={submitting}
            style={styles.submitButton}
          >
            {t('comments.submit')}
          </Button>
        </View>
      </Card.Content>
    </Card>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.darkBlue} />
        <Text style={styles.loadingText}>{t('common.loading')}</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {wc && (
          <Card style={styles.wcInfoCard}>
            <Card.Content>
              <Text variant="headlineSmall" style={styles.wcName}>
                {wc.name}
              </Text>
              <View style={styles.wcRating}>
                <StarRating
                  rating={wc.rating}
                  onChange={() => {}}
                  starSize={20}
                  color={colors.darkBlue}
                />
                <Text style={styles.ratingText}>
                  {wc.rating.toFixed(1)}/5 ({comments.length} {comments.length === 1 ? 'review' : 'reviews'})
                </Text>
              </View>
            </Card.Content>
          </Card>
        )}

        {showAddForm && renderAddCommentForm()}

        <View style={styles.commentsHeader}>
          <Text variant="titleLarge" style={styles.commentsTitle}>
            {t('comments.title')} ({comments.length})
          </Text>
        </View>

        {comments.length === 0 ? (
          <Card style={styles.noCommentsCard}>
            <Card.Content>
              <Text style={styles.noCommentsText}>
                {t('comments.noComments')}
              </Text>
            </Card.Content>
          </Card>
        ) : (
          <View style={styles.commentsList}>
            {comments.map(renderCommentItem)}
          </View>
        )}
      </ScrollView>

      {!showAddForm && (
        <FAB
          style={styles.fab}
          icon="plus"
          onPress={() => setShowAddForm(true)}
          label={t('comments.addComment')}
        />
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 100, // Space for FAB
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
  wcInfoCard: {
    marginBottom: 16,
    backgroundColor: colors.white,
  },
  wcName: {
    textAlign: 'center',
    color: colors.darkBlue,
    marginBottom: 8,
  },
  wcRating: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ratingText: {
    color: colors.gray,
    fontSize: 14,
  },
  addCommentCard: {
    marginBottom: 16,
    backgroundColor: colors.white,
  },
  formTitle: {
    textAlign: 'center',
    color: colors.darkBlue,
    marginBottom: 16,
  },
  commentInput: {
    marginBottom: 16,
  },
  ratingContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  ratingLabel: {
    marginBottom: 8,
    color: colors.darkBlue,
    fontWeight: 'bold',
  },
  star: {
    marginHorizontal: 2,
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    borderColor: colors.gray,
  },
  submitButton: {
    flex: 1,
    backgroundColor: colors.darkBlue,
  },
  commentsHeader: {
    marginBottom: 16,
  },
  commentsTitle: {
    color: colors.darkBlue,
    fontWeight: 'bold',
  },
  noCommentsCard: {
    backgroundColor: colors.white,
  },
  noCommentsText: {
    textAlign: 'center',
    color: colors.gray,
    fontStyle: 'italic',
    padding: 16,
  },
  commentsList: {
    gap: 12,
  },
  commentCard: {
    backgroundColor: colors.white,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  commentAuthor: {
    fontWeight: 'bold',
    color: colors.darkBlue,
    flex: 1,
  },
  commentText: {
    color: colors.black,
    lineHeight: 20,
    marginBottom: 8,
  },
  commentDate: {
    fontSize: 12,
    color: colors.gray,
    textAlign: 'right',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: colors.darkBlue,
  },
});

export default CommentsScreen;