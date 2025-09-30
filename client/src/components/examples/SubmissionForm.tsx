import SubmissionForm from '../SubmissionForm';

export default function SubmissionFormExample() {
  return (
    <div className="max-w-md">
      <SubmissionForm onSubmit={(data) => console.log('Form submitted:', data)} />
    </div>
  );
}
