import { cx } from '../../utils/helpers.js';

export default function Button({ href, variant = 'solid', children, className, ...rest }) {
  const cls = cx('btn', `btn-${variant}`, className);
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        <span>{children}</span>
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      <span>{children}</span>
    </button>
  );
}
