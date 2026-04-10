/**
 * Styles for PostItem component.
 * All colour values are sourced from the centralised Colors constants.
 */
import { StyleSheet } from 'react-native';
import { Colors } from '../../../../core/constants/colors';
import { Spacing } from '../../../../core/theme/spacing';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.CARD_BACKGROUND,
    borderRadius: 8,
    padding: Spacing.MD,
    marginBottom: Spacing.SM,
    borderWidth: 1,
    borderColor: Colors.BORDER,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.TEXT_PRIMARY,
    marginBottom: Spacing.XS,
  },
  body: {
    fontSize: 13,
    color: Colors.TEXT_SECONDARY,
    lineHeight: 18,
  },
});
