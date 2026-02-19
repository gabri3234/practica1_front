interface ErrorProps { message: string; }
export const Error = ({ message }: ErrorProps) => (
  <div className="error-container">
    <p> No se cargo rey {message}</p>
  </div>
);