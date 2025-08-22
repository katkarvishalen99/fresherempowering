export const codingChallenges = {
  easy: [
    {
      title: "Two Sum",
      description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.",
    },
    {
      title: "Reverse a String",
      description: "Write a function that reverses a string. The input string is given as an array of characters.",
    },
    {
      title: "Fizz Buzz",
      description: "Given an integer `n`, return a string array `answer` (1-indexed) where `answer[i]` is 'FizzBuzz' if `i` is divisible by 3 and 5, 'Fizz' if `i` is divisible by 3, 'Buzz' if `i` is divisible by 5, and `i` (as a string) if none of the above conditions are true."
    },
    {
      title: "Palindrome Number",
      description: "Given an integer `x`, return `true` if `x` is a palindrome, and `false` otherwise."
    }
  ],
  medium: [
    {
      title: "Longest Substring Without Repeating Characters",
      description: "Given a string `s`, find the length of the longest substring without repeating characters.",
    },
    {
      title: "Validate Binary Search Tree",
      description: "Given the `root` of a binary tree, determine if it is a valid binary search tree (BST).",
    },
    {
      title: "3Sum",
      description: "Given an integer array `nums`, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`."
    },
    {
      title: "Coin Change",
      description: "You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money. Return the fewest number of coins that you need to make up that amount."
    }
  ],
  hard: [
    {
      title: "Median of Two Sorted Arrays",
      description: "Given two sorted arrays `nums1` and `nums2` of size `m` and `n` respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).",
    },
    {
      title: "Trapping Rain Water",
      description: "Given `n` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
    },
    {
      title: "Word Ladder",
      description: "A transformation sequence from word `beginWord` to `endWord` using a dictionary `wordList` is a sequence of words `beginWord -> s1 -> s2 -> ... -> sk` such that every adjacent pair of words differs by a single letter."
    },
    {
      title: "N-Queens",
      description: "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. Given an integer n, return all distinct solutions to the n-queens puzzle."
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

export const mockTestQuestions = [
  {
    category: "Math",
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
    category: "Math",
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
