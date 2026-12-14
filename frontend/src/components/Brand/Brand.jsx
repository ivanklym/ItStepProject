import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../routes';
import { SparkleIcon } from '../Icons/Icons';
import styles from './Brand.module.css';

const Brand = ({ to = ROUTES.dashboard, compact = false, markOnly = false, className = '' }) => (
  <Link
    to={to}
    className={`${styles.brand} ${compact ? styles.compact : ''} ${
      markOnly ? styles.markOnly : ''
    } ${className}`.trim()}
    aria-label="US Match dashboard"
  >
    <span className={styles.mark}>
      <SparkleIcon size={22} />
    </span>
    {!markOnly && <span className={styles.name}>US Match</span>}
  </Link>
);

export default Brand;
