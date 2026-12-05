import { useCallback, useEffect, useRef, useState } from 'react';
import Modal from './Modal.jsx';

const MAX_MESSAGE = 500;

const initialValues = {
  name: '',
  email: '',
  topic: 'project',
  budget: 'small',
  message: '',
  newsletter: false,
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Please enter a valid email.';
  if (values.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';
  return errors;
}

/**
 * All the form input types:
 *  - controlled: text, email, select, radio, checkbox, textarea
 *  - uncontrolled (via ref): file input
 *  - refs also used for autofocus and focusing the first invalid field
 */
export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null); // holds the submitted data for the modal

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const fileRef = useRef(null); // uncontrolled input

  // Autofocus is disabled in markup on purpose; do it once here
  useEffect(() => {
    nameRef.current?.focus({ preventScroll: true });
  }, []);

  // One handler for every controlled input
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      // Focus the first invalid field
      if (found.name) nameRef.current?.focus();
      else if (found.email) emailRef.current?.focus();
      else messageRef.current?.focus();
      return;
    }

    // Read the uncontrolled file input straight from its ref
    const file = fileRef.current?.files?.[0];

    // TODO: send to a backend / Formspree / Vercel serverless function here
    setSent({ ...values, fileName: file?.name ?? null });

    setValues(initialValues);
    if (fileRef.current) fileRef.current.value = '';
  };

  const closeModal = useCallback(() => setSent(null), []);

  return (
    <>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            ref={nameRef}
            id="name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="topic">What is this about?</label>
          <select id="topic" name="topic" value={values.topic} onChange={handleChange}>
            <option value="project">A project</option>
            <option value="job">A job opportunity</option>
            <option value="hello">Just saying hello</option>
          </select>
        </div>

        <fieldset className="field field--inline">
          <legend>Budget</legend>
          {[
            ['small', 'Under $1k'],
            ['medium', '$1k – $5k'],
            ['large', '$5k+'],
          ].map(([val, label]) => (
            <label key={val}>
              <input
                type="radio"
                name="budget"
                value={val}
                checked={values.budget === val}
                onChange={handleChange}
              />
              {label}
            </label>
          ))}
        </fieldset>

        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            ref={messageRef}
            id="message"
            name="message"
            rows={5}
            maxLength={MAX_MESSAGE}
            value={values.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
          />
          <span className="hint">
            {values.message.length}/{MAX_MESSAGE}
          </span>
          {errors.message && <span className="error">{errors.message}</span>}
        </div>

        <div className="field">
          <label htmlFor="attachment">Attachment (optional)</label>
          <input ref={fileRef} id="attachment" name="attachment" type="file" />
        </div>

        <div className="field field--inline">
          <label>
            <input
              type="checkbox"
              name="newsletter"
              checked={values.newsletter}
              onChange={handleChange}
            />
            Send me occasional updates
          </label>
        </div>

        <button type="submit" className="btn">
          Send message
        </button>
      </form>

      <Modal isOpen={Boolean(sent)} onClose={closeModal} title="Message ready 🎉">
        {sent && (
          <>
            <p>
              Thanks, <strong>{sent.name}</strong>! Here is what was captured:
            </p>
            <ul>
              <li>Email: {sent.email}</li>
              <li>Topic: {sent.topic}</li>
              <li>Budget: {sent.budget}</li>
              <li>Newsletter: {sent.newsletter ? 'yes' : 'no'}</li>
              <li>Attachment: {sent.fileName ?? 'none'}</li>
            </ul>
            <p className="hint">
              (Demo only — wire up a backend or a service like Formspree to actually deliver it.)
            </p>
            <button type="button" className="btn" onClick={closeModal}>
              Close
            </button>
          </>
        )}
      </Modal>
    </>
  );
}
