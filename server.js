const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static files from current directory so index.html is available at /
app.use(express.static(process.cwd()));

// Simple POST /chat endpoint that returns a canned / contextual response
app.post('/chat', async (req, res) => {
  try {
    // Accept either { message: '...' } or { messages: [{role,content}, ...] }
    const { message, messages } = req.body || {};
    let userText = '';

    // Insurance
    else if (/insurance|life insurance|health insurance|auto insurance|umbrella insurance/.test(low)) {
      reply = 'Insurance helps protect you from financial risk.\n- Health insurance covers medical costs.\n- Auto insurance covers car accidents/theft.\n- Life insurance provides for dependents if you pass away.\n- Umbrella insurance adds extra liability protection.\nChoose coverage based on your needs, family, and assets.';
    }
    // Retirement
    else if (/retirement|401k|ira|roth|pension|retire|save for retirement/.test(low)) {
      reply = 'For retirement, start saving early in tax-advantaged accounts like a 401(k) or IRA.\n- Contribute enough to get any employer match.\n- Diversify investments (index funds, bonds).\n- Increase savings rate as income grows.\n- Review your plan yearly.';
    }
    // Taxes
    else if (/tax|taxes|capital gains|tax return|tax-advantaged|deductible|taxes on/.test(low)) {
      reply = 'Taxes affect your take-home pay and investments.\n- Use tax-advantaged accounts (401k, IRA, HSA) to reduce taxes.\n- Long-term capital gains are usually taxed less than short-term.\n- Keep records for deductions and credits.\n- Consult a tax professional for complex situations.';
    }
    // Housing
    else if (/housing|rent|mortgage|buy a house|down payment|refinance|amortization/.test(low)) {
      reply = 'Housing is often your biggest expense.\n- Rent for flexibility and lower upfront costs.\n- Buy for stability and equity, but consider maintenance and long-term plans.\n- Save 20% for a down payment if possible.\n- Refinance if rates drop significantly.';
    }
    // Food & groceries
    else if (/food|groceries|grocery|eating out|meal plan|food budget/.test(low)) {
      reply = 'To manage food costs: plan meals, shop with a list, buy in bulk, and limit eating out.\nTrack spending to spot trends and adjust your budget.';
    }
    // Emergency fund
    else if (/emergency fund|rainy day|unexpected expenses|financial cushion/.test(low)) {
      reply = 'An emergency fund covers 3-6 months of essential expenses.\nKeep it in a high-yield savings account.\nBuild it gradually by saving a set amount each month.';
    }
    // Investing
    else if (/invest|investment|investing|stocks|bonds|etf|mutual fund|portfolio|asset allocation/.test(low)) {
      reply = 'Investing basics: diversify across stocks, bonds, and funds.\n- Favor low-cost index funds for long-term growth.\n- Rebalance yearly.\n- Match your risk tolerance to your goals and timeline.';
    }
    // Credit & debt
    else if (/credit|score|credit score|debt|loan|pay off|consolidate|interest rate/.test(low)) {
      reply = 'To improve credit: pay bills on time, keep credit utilization low, and check your credit report for errors.\nTo pay off debt: focus on high-interest balances first, consider consolidation, and avoid new debt.';
    }
    // College & student loans
    else if (/college|student loan|529 plan|financial aid|scholarship|grant|tuition/.test(low)) {
      reply = 'For college savings, consider a 529 plan for tax advantages.\nCompare scholarships, grants, and loans.\nBorrow only what you need and understand repayment options.';
    }
    // Small business & freelance
    else if (/business|freelance|side hustle|self-employed|invoice|contractor/.test(low)) {
      reply = 'For small business or freelance work:\n- Track all income and expenses.\n- Set aside money for taxes.\n- Use contracts for clarity.\n- Separate business and personal finances.';
    }
    if (Array.isArray(messages) && messages.length > 0) {
      // find last user message
      for (let i = messages.length - 1; i >= 0; i--) {
        if (messages[i].role === 'user') { userText = String(messages[i].content || ''); break; }
      }
    }

    if (!userText && message) userText = String(message || '');
    userText = userText.trim();

    if (!userText) return res.status(400).json({ error: 'Empty message' });

    // Simulate processing delay
    await new Promise((r) => setTimeout(r, 500));

    // Basic canned heuristics based on the last user message
    const low = userText.toLowerCase();
    let reply = '';

    // 3-step plan intent
    if (/3[- ]?step plan|three[- ]?step plan|give me 3 steps|step by step|action plan/.test(low)) {
      reply = 'Here’s a simple 3-step plan for your finances:\n\n1. Track your income and expenses for one month to see where your money goes.\n2. Set a realistic monthly budget with clear categories (housing, food, savings, etc.).\n3. Automate savings and bill payments to stay consistent and avoid late fees.\n\nWant a sample budget or more details for any step?';
    }
    // Sample budget intent: if income is mentioned, show breakdown, else prompt for income
    else if (/sample budget|example budget|budget breakdown|show.*budget|budget for \$?\d+/.test(low)) {
      // Try to extract income from the message
      let incomeMatch = userText.match(/(?:my|our|the)?\s*(income|salary|take[- ]?home|bring home|earn|salary)\s*(is|=|:)?\s*\$?([\d,]+)(?:\s*per\s*(month|year|week))?/i);
      if (incomeMatch) {
        let raw = incomeMatch[3].replace(/,/g, '');
        let period = (incomeMatch[4] || '').toLowerCase() || 'month';
        let income = parseFloat(raw);
        if (isNaN(income) || income <= 0) {
          reply = 'Please provide a valid income amount (e.g., "My income is $4000 per month").';
        } else {
          if (period === 'year') income = income / 12;
          if (period === 'week') income = income * 4.33;
          const savings = Math.round(income * 0.20);
          const investing = Math.round(income * 0.10);
          const household = Math.round(income * 0.30);
          const personal = Math.round(income * 0.18);
          const food = Math.round(income * 0.12);
          const total = savings + investing + household + personal + food;
          const remainder = Math.round(income - total);
          reply = `Here's a rationalized monthly budget for $${income.toLocaleString(undefined, {maximumFractionDigits:0})} income:\n\n` +
            `- Savings: $${savings} (emergency fund, future goals)\n` +
            `- Investing: $${investing} (retirement, index funds)\n` +
            `- Household: $${household} (rent/mortgage, utilities, essentials)\n` +
            `- Personal: $${personal} (entertainment, shopping, self-care)\n` +
            `- Food: $${food} (groceries, eating out)\n` +
            (remainder > 0 ? `- Remainder: $${remainder} (unallocated, adjust as needed)\n` : '') +
            `\nRationale: This breakdown allocates your salary into savings, investing, household, personal, and food categories based on common financial guidelines. Adjust these percentages to fit your real expenses and goals. Want a CSV or spreadsheet version?`;
        }
      } else {
        reply = 'To create a sample budget, please tell me your monthly income (e.g., "My income is $4000 per month") and I’ll generate a breakdown for you.';
      }
    }
    // Pros/cons intent
    else if (/pros and cons|pros\/cons|advantages|disadvantages|benefits|drawbacks/.test(low)) {
      reply = 'To give you pros and cons, please specify the option or decision you’re considering (e.g., "pros and cons of renting vs buying a home").';
    }
    // CSV/spreadsheet intent
    else if (/csv|spreadsheet|excel|table/.test(low)) {
      reply = 'I can generate a CSV or table for your budget. Please provide your monthly income or a list of your main expenses.';
    }
    // Detect income statement and suggest a rationalized budget (improved for flexible input)
    else if ((incomeMatch = userText.match(/(?:ik\s*budget\s*)?(?:my|our|the)?\s*(income|salary|take[- ]?home|bring home|earn|salary)\s*(is|=|:)?\s*\$?([\d,]+)(?:\s*per\s*(month|year|week))?/i))) {
      let raw = incomeMatch[3].replace(/,/g, '');
      let period = (incomeMatch[4] || '').toLowerCase() || 'month';
      let income = parseFloat(raw);
      if (isNaN(income) || income <= 0) {
        reply = 'Please provide a valid income amount (e.g., "My income is $4000 per month").';
      } else {
        if (period === 'year') income = income / 12;
        if (period === 'week') income = income * 4.33;
        const savings = Math.round(income * 0.20);
        const investing = Math.round(income * 0.10);
        const household = Math.round(income * 0.30);
        const personal = Math.round(income * 0.18);
        const food = Math.round(income * 0.12);
        const total = savings + investing + household + personal + food;
        const remainder = Math.round(income - total);
        reply = `Here's a rationalized monthly budget for $${income.toLocaleString(undefined, {maximumFractionDigits:0})} income:\n\n` +
          `- Savings: $${savings} (emergency fund, future goals)\n` +
          `- Investing: $${investing} (retirement, index funds)\n` +
          `- Household: $${household} (rent/mortgage, utilities, essentials)\n` +
          `- Personal: $${personal} (entertainment, shopping, self-care)\n` +
          `- Food: $${food} (groceries, eating out)\n` +
          (remainder > 0 ? `- Remainder: $${remainder} (unallocated, adjust as needed)\n` : '') +
          `\nRationale: This breakdown allocates your salary into savings, investing, household, personal, and food categories based on common financial guidelines. Adjust these percentages to fit your real expenses and goals. Want a CSV or spreadsheet version?`;
      }
    }
    else if (/hello|hi|hey|good (morning|afternoon|evening)/.test(low)) {
      reply = 'Hello! I\'m your Financial Education Assistant. How can I help you with budgeting, investing, or credit today?';
    } else if (/budget|saving|savings/.test(low)) {
      reply = 'A good rule of thumb is to start with a simple budget: track income, prioritize essential expenses, set a fixed savings target (for example 10-20% of income), and automate transfers to a savings account.';
    } else if (/invest|investment|investing|stocks|bonds|etf/.test(low)) {
      reply = 'Investing basics: diversify across assets, understand your risk tolerance, and favor low-cost index funds for long-term growth. Consider starting with a small, regular contribution to benefit from dollar-cost averaging.';
    } else if (/credit|score|credit score|debt/.test(low)) {
      reply = 'To improve credit: pay bills on time, keep credit utilization low (under ~30%), avoid opening many new accounts at once, and review your credit report for errors.';
    } else if (/how long|how many months|time to save|when will i/.test(low)) {
      reply = 'To estimate time to reach a savings goal, tell me your target amount, current balance, and how much you can save each month and I can calculate an estimate.';
    } else {
      // generic supportive reply for continued conversation
      reply = `I heard: \"${userText}\". Tell me more, or ask for a 3-step plan, a sample budget, or pros/cons and I\\'ll help.`;
    }

    return res.json({ response: reply });
  } catch (err) {
    console.error('Error in /chat:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Stub chat server listening on http://localhost:${PORT}`);
  console.log('Serving files from:', process.cwd());
});
