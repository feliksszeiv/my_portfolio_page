import { useForm, ValidationError } from '@formspree/react';

export default function CommissionForm() {
  const [state, handleSubmit] = useForm('meakqrrl');

  if (state.succeeded) {
    return (
      <div className="form form--done" role="status">
        <h3>Commission Request Sent</h3>
        <p>Thank you! We will review your request and get back to you :)</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Commission Form</h3>
      <p className="form__intro">Create a commission request and we will get back to you :)</p>

      <div className="form__row">
        <label>
          <span>Name *</span>
          <input type="text" name="name" autoComplete="name" required />
          <ValidationError field="name" prefix="Name" errors={state.errors} className="form__error" />
        </label>
        <label>
          <span>Email *</span>
          <input type="email" name="email" autoComplete="email" required />
          <ValidationError field="email" prefix="Email" errors={state.errors} className="form__error" />
        </label>
      </div>

      <label>
        <span>Description *</span>
        <textarea name="description" rows={4} placeholder="Describe your commission request..." required />
        <ValidationError field="description" prefix="Description" errors={state.errors} className="form__error" />
      </label>

      <label>
        <span>Budget *</span>
        <input type="text" name="budget" placeholder="What's your budget for the commission?" required />
        <ValidationError field="budget" prefix="Budget" errors={state.errors} className="form__error" />
      </label>

      <ValidationError errors={state.errors} className="form__error" />

      <button type="submit" className="form__submit" disabled={state.submitting}>
        {state.submitting ? 'Sending…' : 'Send Commission Request'}
      </button>
    </form>
  );
}
