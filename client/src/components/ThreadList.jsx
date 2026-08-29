import { useQuery } from "@tanstack/react-query";
import { getThreads } from "../services/threads.service"; // Adjust relative path if required

export default function ThreadList() {
  // Call useQuery with queryKey array and queryFn function reference
  const {
    data: threads,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["threads"],
    queryFn: getThreads, // CRITICAL: Reference 'getThreads', NOT execution 'getThreads()'
  });

  // State 1: Render loading state
  if (isPending) {
    return <p>Loading threads...</p>;
  }

  // State 2: Render error state
  if (isError) {
    return <p>Error loading threads: {error.message}</p>;
  }

  // State 3: Render data state
  return (
    <ul>
      {threads.map((thread) => (
        <li key={thread.id}>{thread.title}</li>
      ))}
    </ul>
  );
}
