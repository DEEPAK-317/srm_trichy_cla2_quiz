/**
 * REPLACING LOCALSTORAGE WITH BACKEND API CALLS
 * 
 * Update your existing JavaScript code with the following generic patterns.
 */

// 1. SAVING A RESULT (Replace your localStorage save logic)
async function saveQuizResult(studentData) {
  try {
    const response = await fetch('/save-result', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      // Ensure the keys match the backend API expectation: name, reg, className, correct, percentage, grade
      body: JSON.stringify({
        name: studentData.name,
        reg: studentData.reg,
        className: studentData.className, // Note: used 'className' to avoid reserved word 'class'
        correct: studentData.correct,
        percentage: studentData.percentage,
        grade: studentData.grade
      })
    });

    const data = await response.json();
    if (response.ok) {
      console.log('Result saved successfully to database!', data);
      // Optional: Redirect or show success message here
    } else {
      console.error('Failed to save:', data.error);
      // Handle error message
    }
  } catch (err) {
    console.error('Network error:', err);
  }
}

// 2. FETCHING RESULTS (Replace your localStorage get logic for admin dashboard)
async function fetchAllResults() {
  try {
    const response = await fetch('/results');
    const results = await response.json();
    
    if (response.ok) {
      console.log('Successfully fetched results:', results);
      // Logic to populate your results table/dashboard
      // e.g., renderTable(results);
    } else {
      console.error('Failed to fetch:', results.error);
    }
  } catch (err) {
    console.error('Network error:', err);
  }
}
