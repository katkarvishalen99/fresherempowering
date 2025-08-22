
export const codingChallenges = {
  easy: [
    {
      title: "Two Sum",
      description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.",
      solution: `
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
}
      `,
    },
    {
      title: "Reverse a String",
      description: "Write a function that reverses a string. The input string is given as an array of characters.",
      solution: `
function reverseString(s) {
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    const temp = s[left];
    s[left] = s[right];
    s[right] = temp;
    left++;
    right--;
  }
  return s;
}
      `,
    },
    {
      title: "Fizz Buzz",
      description: "Given an integer `n`, return a string array `answer` (1-indexed) where `answer[i]` is 'FizzBuzz' if `i` is divisible by 3 and 5, 'Fizz' if `i` is divisible by 3, 'Buzz' if `i` is divisible by 5, and `i` (as a string) if none of the above conditions are true.",
      solution: `
function fizzBuzz(n) {
  const answer = [];
  for (let i = 1; i <= n; i++) {
    let str = "";
    if (i % 3 === 0) {
      str += "Fizz";
    }
    if (i % 5 === 0) {
      str += "Buzz";
    }
    if (str === "") {
      str = i.toString();
    }
    answer.push(str);
  }
  return answer;
}
      `,
    },
    {
      title: "Palindrome Number",
      description: "Given an integer `x`, return `true` if `x` is a palindrome, and `false` otherwise.",
      solution: `
function isPalindrome(x) {
  if (x < 0) {
    return false;
  }
  return x === parseInt(x.toString().split('').reverse().join(''));
}
      `,
    }
  ],
  medium: [
    {
      title: "Longest Substring Without Repeating Characters",
      description: "Given a string `s`, find the length of the longest substring without repeating characters.",
      solution: `
function lengthOfLongestSubstring(s) {
  let maxLength = 0;
  let start = 0;
  const charMap = {};

  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    if (charMap[char] >= start) {
      start = charMap[char] + 1;
    }
    charMap[char] = i;
    maxLength = Math.max(maxLength, i - start + 1);
  }

  return maxLength;
}
      `,
    },
    {
      title: "Validate Binary Search Tree",
      description: "Given the `root` of a binary tree, determine if it is a valid binary search tree (BST).",
      solution: `
function isValidBST(root, min = null, max = null) {
  if (!root) {
    return true;
  }
  if ((min !== null && root.val <= min) || (max !== null && root.val >= max)) {
    return false;
  }
  return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);
}
      `,
    },
    {
      title: "3Sum",
      description: "Given an integer array `nums`, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`.",
      solution: `
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const result = [];

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) {
      continue;
    }

    let left = i + 1;
    let right = nums.length - 1;
    const target = -nums[i];

    while (left < right) {
      const sum = nums[left] + nums[right];
      if (sum === target) {
        result.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++;
        right--;
      } else if (sum < target) {
        left++;
      } else {
        right--;
      }
    }
  }
  return result;
}
      `,
    },
    {
      title: "Coin Change",
      description: "You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money. Return the fewest number of coins that you need to make up that amount.",
      solution: `
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (const coin of coins) {
    for (let i = coin; i <= amount; i++) {
      dp[i] = Math.min(dp[i], dp[i - coin] + 1);
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}
      `,
    }
  ],
  hard: [
    {
      title: "Median of Two Sorted Arrays",
      description: "Given two sorted arrays `nums1` and `nums2` of size `m` and `n` respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).",
      solution: `
function findMedianSortedArrays(nums1, nums2) {
  const merged = [];
  let i = 0, j = 0;
  while (i < nums1.length && j < nums2.length) {
    if (nums1[i] < nums2[j]) {
      merged.push(nums1[i++]);
    } else {
      merged.push(nums2[j++]);
    }
  }
  while (i < nums1.length) merged.push(nums1[i++]);
  while (j < nums2.length) merged.push(nums2[j++]);

  const mid = Math.floor(merged.length / 2);
  if (merged.length % 2 === 0) {
    return (merged[mid - 1] + merged[mid]) / 2;
  } else {
    return merged[mid];
  }
}
      `,
    },
    {
      title: "Trapping Rain Water",
      description: "Given `n` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
      solution: `
function trap(height) {
  let left = 0, right = height.length - 1;
  let leftMax = 0, rightMax = 0;
  let water = 0;

  while (left < right) {
    if (height[left] < height[right]) {
      if (height[left] >= leftMax) {
        leftMax = height[left];
      } else {
        water += leftMax - height[left];
      }
      left++;
    } else {
      if (height[right] >= rightMax) {
        rightMax = height[right];
      } else {
        water += rightMax - height[right];
      }
      right--;
    }
  }
  return water;
}
      `,
    },
    {
      title: "Word Ladder",
      description: "A transformation sequence from word `beginWord` to `endWord` using a dictionary `wordList` is a sequence of words `beginWord -> s1 -> s2 -> ... -> sk` such that every adjacent pair of words differs by a single letter.",
      solution: `
function ladderLength(beginWord, endWord, wordList) {
  const wordSet = new Set(wordList);
  if (!wordSet.has(endWord)) {
    return 0;
  }

  let queue = [beginWord];
  let level = 1;

  while (queue.length > 0) {
    const size = queue.length;
    for (let i = 0; i < size; i++) {
      const word = queue.shift();
      if (word === endWord) {
        return level;
      }
      for (let j = 0; j < word.length; j++) {
        for (let k = 97; k <= 122; k++) { // a-z
          const newWord = word.slice(0, j) + String.fromCharCode(k) + word.slice(j + 1);
          if (wordSet.has(newWord)) {
            queue.push(newWord);
            wordSet.delete(newWord);
          }
        }
      }
    }
    level++;
  }

  return 0;
}
      `,
    },
    {
      title: "N-Queens",
      description: "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. Given an integer n, return all distinct solutions to the n-queens puzzle.",
      solution: `
function solveNQueens(n) {
  const result = [];
  const board = Array(n).fill(0).map(() => Array(n).fill('.'));

  function isSafe(row, col) {
    // Check column
    for (let i = 0; i < row; i++) {
      if (board[i][col] === 'Q') return false;
    }
    // Check upper-left diagonal
    for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
      if (board[i][j] === 'Q') return false;
    }
    // Check upper-right diagonal
    for (let i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
      if (board[i][j] === 'Q') return false;
    }
    return true;
  }

  function backtrack(row) {
    if (row === n) {
      result.push(board.map(row => row.join('')));
      return;
    }
    for (let col = 0; col < n; col++) {
      if (isSafe(row, col)) {
        board[row][col] = 'Q';
        backtrack(row + 1);
        board[row][col] = '.';
      }
    }
  }

  backtrack(0);
  return result;
}
      `,
    }
  ],
};

export const interviewQuestions = {
  "software-engineer": [
    "Explain the difference between a process and a thread.",
    "What are the four main principles of Object-Oriented Programming (OOP)?",
    "Describe the different types of SQL joins.",
    "What is REST, and what are its principles?",
    "How does a hash map work?",
    "What is the time complexity of a binary search?",
    "Explain the concept of 'technical debt'.",
  ],
  "data-analyst": [
    "What is the difference between supervised and unsupervised learning?",
    "Explain p-value and its significance.",
    "What is data cleaning and why is it important?",
    "Describe a time you had to explain a complex data finding to a non-technical audience.",
    "What are your favorite data visualization tools and why?",
  ],
  "product-manager": [
    "How would you design a new feature for our product?",
    "What is your approach to prioritizing tasks?",
    "How do you measure the success of a product?",
    "Describe a time you had to make a decision with incomplete data.",
    "How do you handle conflict with engineering or design teams?",
  ],
  "cloud-engineer": [
    "What is the difference between IaaS, PaaS, and SaaS?",
    "Explain the concept of autoscaling in the cloud.",
    "What is a VPC and why is it important?",
    "How do you manage security in the cloud?",
    "Describe your experience with a specific cloud provider (AWS, GCP, Azure).",
  ],
  "devops-engineer": [
    "What is Infrastructure as Code (IaC)?",
    "Explain the CI/CD pipeline.",
    "What are the benefits of using containerization technologies like Docker?",
    "How do you monitor applications and infrastructure?",
    "What is your experience with configuration management tools like Ansible or Puppet?",
  ],
  "kubernetes-platform-engineer": [
    "What are the main components of a Kubernetes cluster?",
    "Explain the difference between a Deployment and a StatefulSet.",
    "How does networking work in Kubernetes?",
    "What are Helm charts and why are they used?",
    "How would you troubleshoot a crashing pod?",
  ],
  "full-stack-developer": [
    "Explain the difference between client-side and server-side rendering.",
    "What are some common security vulnerabilities in web applications?",
    "Describe your experience with both relational and NoSQL databases.",
    "How do you handle state management in a large front-end application?",
    "What is the role of a message queue in a system architecture?",
  ],
  "python-developer": [
    "What are decorators in Python and how are they used?",
    "Explain the Global Interpreter Lock (GIL) in Python.",
    "What is the difference between a list and a tuple?",
    "How does memory management work in Python?",
    "Describe a time you used list comprehensions to simplify your code.",
  ],
};

export const mockTests = [
  {
    name: "Mock Test 1",
    questions: [
      {
        category: "Aptitude",
        question: "If a car travels at 60 km/h, how far will it travel in 2.5 hours?",
        options: ["120 km", "150 km", "180 km", "200 km"],
        answer: "150 km",
        explanation: "Distance = Speed × Time. So, 60 km/h × 2.5 h = 150 km.",
      },
      {
        category: "English",
        question: "Choose the synonym for 'ubiquitous'.",
        options: ["Rare", "Scarce", "Everywhere", "Hidden"],
        answer: "Everywhere",
        explanation: "'Ubiquitous' means present, appearing, or found everywhere.",
      },
      {
        category: "Logical Reasoning",
        question: "Which number should come next in the series: 2, 6, 12, 20, 30, ...?",
        options: ["36", "40", "42", "48"],
        answer: "42",
        explanation: "The pattern is n(n+1). 1*2=2, 2*3=6, 3*4=12, 4*5=20, 5*6=30, 6*7=42.",
      },
       {
        category: "Aptitude",
        question: "What is 15% of 300?",
        options: ["30", "45", "50", "60"],
        answer: "45",
        explanation: "15% of 300 is (15/100) * 300 = 45.",
      },
       {
        category: "English",
        question: "Identify the correct spelling.",
        options: ["Acomodate", "Accommodate", "Acommodate", "Accomodate"],
        answer: "Accommodate",
        explanation: "The correct spelling is 'Accommodate', with double 'c' and double 'm'.",
      },
      {
        category: "Logical Reasoning",
        question: "In a certain code, 'FASHION' is coded as 'FOIHSAN'. How is 'PROBLEM' coded in that code?",
        options: ["PELBORM", "PRBOELM", "PELBROM", "RPBOELM"],
        answer: "PELBORM",
        explanation: "The first and last letters of the word remain in their places. The remaining letters are reversed. So, P and M stay, and ROLEB becomes BELOR.",
      },
      {
        category: "Aptitude",
        question: "A man can row at 5 km/hr in still water. If the velocity of the current is 1 km/hr and it takes him 1 hour to row to a place and come back, how far is the place?",
        options: ["2.4 km", "2.5 km", "3 km", "3.2 km"],
        answer: "2.4 km",
        explanation: "Let the distance be x km. Speed downstream = (5+1) = 6 km/hr. Speed upstream = (5-1) = 4 km/hr. (x/6) + (x/4) = 1 => (2x+3x)/12 = 1 => 5x = 12 => x = 2.4 km.",
      },
      {
        category: "English",
        question: "An instrument for measuring the force of the wind is called?",
        options: ["Manometer", "Anemometer", "Micrometer", "Barometer"],
        answer: "Anemometer",
        explanation: "An anemometer is a device used for measuring wind speed and direction.",
      }
    ]
  },
  {
    name: "Mock Test 2",
    questions: [
      {
        category: "Logical Reasoning",
        question: "Dog is to Bark as Goat is to...?",
        options: ["Bleat", "Howl", "Grunt", "Squeak"],
        answer: "Bleat",
        explanation: "The question asks for the sound made by the animal. A dog barks, and a goat bleats.",
      },
      {
        category: "Aptitude",
        question: "The sum of two numbers is 25 and their difference is 13. Find their product.",
        options: ["104", "114", "315", "325"],
        answer: "114",
        explanation: "Let the numbers be x and y. x + y = 25 and x - y = 13. Solving these, we get x = 19, y = 6. Their product is 19 * 6 = 114.",
      },
       {
        category: "English",
        question: "Choose the antonym for 'benevolent'.",
        options: ["Kind", "Malevolent", "Generous", "Friendly"],
        answer: "Malevolent",
        explanation: "'Benevolent' means well-meaning and kindly. 'Malevolent' means having or showing a wish to do evil to others.",
      },
      {
        category: "Logical Reasoning",
        question: "If 'CAT' is coded as 'DBU', how is 'DOG' coded?",
        options: ["EPH", "FPI", "EPH", "FPH"],
        answer: "EPH",
        explanation: "Each letter is shifted one position forward in the alphabet. C->D, A->B, T->U. So, D->E, O->P, G->H.",
      },
      {
        category: "Aptitude",
        question: "A vendor bought toffees at 6 for a rupee. How many for a rupee must he sell to gain 20%?",
        options: ["3", "4", "5", "Cannot be determined"],
        answer: "5",
        explanation: "Cost Price of 6 toffees = Re. 1. Selling Price of 6 toffees = 120% of Re. 1 = Re. 1.20. For Re. 1.20, toffees sold = 6. For Re. 1, toffees sold = (6/1.20) * 1 = 5.",
      },
      {
        category: "English",
        question: "The phrase 'a stone's throw away' means:",
        options: ["Very far", "A short distance", "A place where stones are found", "A difficult place to reach"],
        answer: "A short distance",
        explanation: "The idiom 'a stone's throw away' means a very short distance.",
      },
      {
        category: "Logical Reasoning",
        question: "Find the odd one out: 3, 5, 11, 14, 17, 21.",
        options: ["14", "17", "21", "11"],
        answer: "14",
        explanation: "All the other numbers are odd numbers, except 14.",
      },
      {
        category: "Aptitude",
        question: "The sum of the present ages of a father and his son is 60 years. Six years ago, father's age was five times the age of the son. After 6 years, son's age will be:",
        options: ["12 years", "14 years", "18 years", "20 years"],
        answer: "20 years",
        explanation: "Let the present ages of son and father be x and (60-x) years respectively. Six years ago, (60-x)-6 = 5(x-6) => 54-x = 5x-30 => 6x = 84 => x=14. Son's present age is 14 years. After 6 years, son's age will be (14+6) = 20 years.",
      }
    ]
  },
  {
    name: "Mock Test 3",
    questions: [
      {
        category: "English",
        question: "Complete the sentence: 'The student was _______ for his excellent performance.'",
        options: ["praised", "prayed", "preyed", "priced"],
        answer: "praised",
        explanation: "'Praised' means to express warm approval or admiration of.",
      },
      {
        category: "Logical Reasoning",
        question: "A man walks 5 km toward the south and then turns to the right. After walking 3 km he turns to the left and walks 5 km. Now in which direction is he from the starting place?",
        options: ["West", "South", "North-East", "South-West"],
        answer: "South-West",
        explanation: "The man first walks south. Turning right means he walks west. Then turning left means he walks south again. So his final position is to the south and west of his starting point.",
      },
      {
        category: "Aptitude",
        question: "A train 100 meters long is running at the speed of 30 km/hr. Find the time taken by it to pass a man standing near the railway line.",
        options: ["10 seconds", "12 seconds", "14 seconds", "16 seconds"],
        answer: "12 seconds",
        explanation: "Speed of train = 30 km/hr = 30 * (5/18) m/sec = 25/3 m/sec. Time taken to pass the man = 100 / (25/3) = (100 * 3) / 25 = 12 seconds.",
      },
      {
        category: "English",
        question: "What is the meaning of the idiom 'to bite the bullet'?",
        options: ["To eat something quickly", "To get into a fight", "To face a difficult situation with courage", "To avoid a responsibility"],
        answer: "To face a difficult situation with courage",
        explanation: "The idiom 'to bite the bullet' means to endure a painful or otherwise unpleasant situation that is seen as unavoidable.",
      },
      {
        category: "Logical Reasoning",
        question: "Statement: All pens are pencils. Some pencils are erasers. Conclusion: I. Some pens are erasers. II. No pen is an eraser.",
        options: ["Only conclusion I follows", "Only conclusion II follows", "Either I or II follows", "Neither I nor II follows"],
        answer: "Either I or II follows",
        explanation: "This is a case of uncertainty. There is no direct connection between pens and erasers. One of the possibilities (Some pens are erasers or No pen is an eraser) must be true.",
      },
      {
        category: "Aptitude",
        question: "What least number must be added to 1056, so that the sum is completely divisible by 23?",
        options: ["2", "3", "18", "21"],
        answer: "2",
        explanation: "On dividing 1056 by 23, we get remainder 21. Number to be added = (23 - 21) = 2.",
      },
      {
        category: "English",
        question: "I prefer tea ____ coffee.",
        options: ["than", "over", "to", "from"],
        answer: "to",
        explanation: "The verb 'prefer' is followed by the preposition 'to'.",
      },
      {
        category: "Logical Reasoning",
        question: "Look at this series: 22, 21, 23, 22, 24, 23, ... What number should come next?",
        options: ["22", "24", "25", "26"],
        answer: "25",
        explanation: "This is an alternating subtraction and addition series. First, 1 is subtracted, then 2 is added. So, 23 + 2 = 25.",
      }
    ]
  },
  {
    name: "Mock Test 4",
    questions: [
        {
            category: "Aptitude",
            question: "Find the average of first 10 prime numbers.",
            options: ["12.9", "13.9", "10", "11.9"],
            answer: "12.9",
            explanation: "First 10 prime numbers are 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. Sum = 129. Average = 129/10 = 12.9.",
        },
        {
            category: "English",
            question: "Select the correctly punctuated sentence.",
            options: [
                "Lets eat grandma.",
                "Let's eat grandma.",
                "Lets eat, grandma.",
                "Let's eat, grandma."
            ],
            answer: "Let's eat, grandma.",
            explanation: "Punctuation can save lives. 'Let's' is the contraction for 'let us'. The comma is needed to address 'grandma' directly.",
        },
        {
            category: "Logical Reasoning",
            question: "Which word does not belong with the others?",
            options: ["Guitar", "Flute", "Violin", "Cello"],
            answer: "Flute",
            explanation: "Guitar, Violin, and Cello are string instruments. A flute is a woodwind instrument.",
        },
        {
            category: "Aptitude",
            question: "The price of a shirt is decreased by 25% and then increased by 20%. What is the final price of the shirt if the original price was $100?",
            options: ["$90", "$95", "$100", "$105"],
            answer: "$90",
            explanation: "After 25% decrease: $100 * (1 - 0.25) = $75. Then, 20% increase: $75 * (1 + 0.20) = $90.",
        },
        {
            category: "English",
            question: "He is a man of _______ principles.",
            options: ["strong", "moral", "high", "all of the above"],
            answer: "all of the above",
            explanation: "All the options fit grammatically and semantically, indicating a person with high ethical standards.",
        },
        {
            category: "Logical Reasoning",
            question: "A clock is started at noon. By 10 minutes past 5, the hour hand has turned through:",
            options: ["145°", "150°", "155°", "160°"],
            answer: "155°",
            explanation: "Angle traced by hour hand in 12 hrs = 360°. Angle traced in 5 hrs 10 min (31/6 hrs) = (360/12) * (31/6) = 155°.",
        },
        {
            category: "Aptitude",
            question: "A can do a piece of work in 7 days of 9 hours each and B can do it in 6 days of 7 hours each. How long will they take to do it, working together 8 2/5 hours a day?",
            options: ["2 days", "3 days", "4 days", "5 days"],
            answer: "3 days",
            explanation: "A can complete the work in (7*9) = 63 hours. B can complete the work in (6*7) = 42 hours. A's 1 hour's work = 1/63, B's 1 hour's work = 1/42. (A+B)'s 1 hour's work = (1/63 + 1/42) = 5/126. Both will finish the work in 126/5 hours. Number of days = (126/5) / (42/5) = 3 days.",
        },
        {
            category: "English",
            question: "The little girl ______ her dog for a walk.",
            options: ["take", "takes", "took", "taked"],
            answer: "took",
            explanation: "The simple past tense 'took' is appropriate here to describe a completed action.",
        }
    ]
  },
  {
      name: "Mock Test 5",
      questions: [
          {
              category: "Logical Reasoning",
              question: "If A is the brother of B, B is the sister of C, and C is the father of D, how is D related to A?",
              options: ["Brother", "Sister", "Nephew", "Cannot be determined"],
              answer: "Cannot be determined",
              explanation: "D is the child of C, and A is the brother of C. So A is D's uncle. However, the gender of D is not specified, so we cannot determine if D is a nephew or a niece.",
          },
          {
              category: "Aptitude",
              question: "A pipe can fill a tank in 15 hours. Due to a leak in the bottom, it is filled in 20 hours. If the tank is full, how much time will the leak take to empty it?",
              options: ["30 hours", "40 hours", "50 hours", "60 hours"],
              answer: "60 hours",
              explanation: "Work done by the inlet in 1 hour = 1/15. Work done by the inlet and leak in 1 hour = 1/20. Work done by the leak in 1 hour = 1/15 - 1/20 = (4-3)/60 = 1/60. So, the leak will empty the full tank in 60 hours.",
          },
          {
              category: "English",
              question: "Choose the word that is most nearly opposite in meaning to 'ephemeral'.",
              options: ["transitory", "short-lived", "eternal", "momentary"],
              answer: "eternal",
              explanation: "'Ephemeral' means lasting for a very short time. 'Eternal' means lasting or existing forever.",
          },
          {
              category: "Logical Reasoning",
              question: "Look at this series: 7, 10, 8, 11, 9, 12, ... What number should come next?",
              options: ["7", "10", "12", "13"],
              answer: "10",
              explanation: "This is an alternating series. One series is 7, 8, 9, ... (adding 1). The other series is 10, 11, 12, ... (adding 1). The next number would be from the first series, so it is 10.",
          },
          {
              category: "Aptitude",
              question: "The ratio of two numbers is 3:4 and their HCF is 4. What will be their LCM?",
              options: ["12", "16", "24", "48"],
              answer: "48",
              explanation: "Let the numbers be 3x and 4x. Their HCF is x, so x=4. The numbers are 12 and 16. LCM(12, 16) = 48.",
          },
          {
              category: "English",
              question: "A person who can speak many languages is known as a ________.",
              options: ["Linguist", "Polyglot", "Bilingual", "Monolingual"],
              answer: "Polyglot",
              explanation: "A polyglot is a person who knows and is able to use several languages.",
          },
          {
              category: "Logical Reasoning",
              question: "If PALE is coded as 2134, EARTH is coded as 41590, how is PEARL coded in that language?",
              options: ["24153", "25413", "25430", "29530"],
              answer: "24153",
              explanation: "The letters are coded as: P=2, A=1, L=3, E=4, R=5, T=9, H=0. So PEARL is coded as 24153.",
          },
          {
              category: "Aptitude",
              question: "In an election between two candidates, one got 55% of the total valid votes, 20% of the votes were invalid. If the total number of votes was 7500, the number of valid votes that the other candidate got, was:",
              options: ["2500", "2700", "2900", "3100"],
              answer: "2700",
              explanation: "Total votes = 7500. Invalid votes = 20% of 7500 = 1500. Valid votes = 7500 - 1500 = 6000. First candidate got 55% of valid votes. Other candidate got (100-55)% = 45% of valid votes. 45% of 6000 = 2700.",
          }
      ]
  }
];

export const interviewTips = [
  {
    company: "Google",
    tips: [
      "Understand Big O notation thoroughly. Google interviews focus heavily on algorithms and data structures.",
      "Be prepared for questions about system design, even for junior roles. Think about scalability, reliability, and trade-offs.",
      "Practice coding on a whiteboard or in a Google Doc. They want to see your thought process.",
      "Know your resume inside out. Be ready to discuss any project or experience in detail.",
      "Prepare for behavioral questions using the STAR method (Situation, Task, Action, Result)."
    ],
  },
  {
    company: "Microsoft",
    tips: [
      "Microsoft interviews often involve coding problems that are slightly more practical than Google's.",
      "System design questions are common. Focus on designing large-scale, distributed systems.",
      "They value collaboration and a 'growth mindset'. Be prepared to talk about how you learn and work with others.",
      "Familiarize yourself with Microsoft's products and technologies, like Azure and Office 365.",
      "Ask thoughtful questions at the end of the interview. It shows your interest in the company and the role.",
    ],
  },
  {
    company: "Amazon (AWS)",
    tips: [
      "Deeply understand Amazon's 16 Leadership Principles. Many behavioral questions will be based on them.",
      "Be ready for a mix of coding, system design, and behavioral questions.",
      "For system design, focus on scalability and cost-effectiveness, key principles for AWS.",
      "Practice solving problems under pressure. The interview pace can be fast.",
      "If you're interviewing for an AWS role, be prepared for in-depth questions about cloud services and architecture.",
    ],
  },
];
