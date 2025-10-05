interface ErrorAlertProps {
  title?: string;
  message: string;
  details?: any;
  onRetry?: () => void;
  onDismiss?: () => void;
}

function ErrorAlert({ 
  title = 'Error', 
  message, 
  details, 
  onRetry, 
  onDismiss 
}: ErrorAlertProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
      <div className="flex items-start gap-3">
        <div className="text-red-500 text-xl">✕</div>
        <div className="flex-1">
          <h3 className="font-semibold text-red-900">{title}</h3>
          <p className="text-red-700 mt-1">{message}</p>
          
          {details && (
            <details className="mt-2">
              <summary className="text-sm text-red-600 cursor-pointer hover:underline">
                Show details
              </summary>
              <pre className="mt-2 text-xs bg-red-100 p-2 rounded overflow-auto">
                {JSON.stringify(details, null, 2)}
              </pre>
            </details>
          )}

          <div className="flex gap-2 mt-3">
            {onRetry && (
              <button onClick={onRetry} className="text-sm text-red-700 hover:underline">
                Try Again
              </button>
            )}
            {onDismiss && (
              <button onClick={onDismiss} className="text-sm text-red-600 hover:underline">
                Dismiss
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ErrorAlert;