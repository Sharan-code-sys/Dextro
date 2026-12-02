import {
  WORLD_1_TO_3_CONCEPTS,
  WORLD_1_TO_3_QUESTIONS,
} from './curriculumWorlds1To3';
import {
  WORLD_4_TO_6_CONCEPTS,
  WORLD_4_TO_6_QUESTIONS,
} from './curriculumWorlds4To6';

export const CONCEPT_NOTES_BY_ID = {
  ...WORLD_1_TO_3_CONCEPTS,
  ...WORLD_4_TO_6_CONCEPTS,
};

export const QUESTION_BANK = {
  // WORLD 1 (Class 5 Maths & Science — Foundation)
  'w1-n1': [
    { id: 'w1n1-1', kind: 'image', visualKey: 'shells-tens', prompt: 'Look at the picture: 2 groups of 10 shells plus 4 single shells equals:', options: ['14', '24', '42', '20'], correctIndex: 1, explanation: '2 tens (20) + 4 ones = 24 shells.', hint: 'Count tens first (10, 20), then add 4!' },
    { id: 'w1n1-2', kind: 'truefalse', prompt: 'True or False: In the Indian system, 1 Lakh equals 1,00,000.', options: ['True', 'False'], correctIndex: 0, explanation: '1 Lakh has five zeros: 1,00,000.', hint: '100 thousands make 1 Lakh!' },
    { id: 'w1n1-3', kind: 'fillblank', prompt: 'In 74,829, the place value of 4 is ____.', answer: '4000', accepted: ['4000', '4,000'], explanation: '4 sits in the thousands place, so its value is 4,000.', hint: 'Count places from right: ones, tens, hundreds, thousands!' },
    { id: 'w1n1-4', kind: 'order', prompt: 'Arrange these numbers from SMALLEST to LARGEST:', items: ['45,210', '19,800', '32,500'], correctOrder: ['19,800', '32,500', '45,210'], explanation: '19,800 < 32,500 < 45,210.', hint: 'Start with the smallest thousands digit (19).' },
    { id: 'w1n1-5', kind: 'match', prompt: 'Match each Indian number name to its numeral:', pairs: [{ left: 'Ten Thousand', right: '10,000' }, { left: 'One Lakh', right: '1,00,000' }, { left: 'Fifty Thousand', right: '50,000' }], explanation: 'Matching Indian commas groups thousands and lakhs accurately!', hint: 'Count the zeros carefully.' },
    { id: 'w1n1-6', kind: 'mcq', prompt: 'Which is the largest 5-digit number?', options: ['99,990', '99,999', '10,000', '90,999'], correctIndex: 1, explanation: '99,999 is the greatest 5-digit number before 1,00,000.', hint: 'Put the biggest digit 9 in every place!' },
  ],
  'w1-n2': [
    { id: 'w1n2-1', kind: 'image', visualKey: 'pizza-half', prompt: '2 shaded slices out of 4 equal pizza slices equals:', options: ['1/4', '1/2', '3/4', '2/3'], correctIndex: 1, explanation: '2/4 simplifies to 1/2—exact half!', hint: 'Compare the shaded teal half with the white half.' },
    { id: 'w1n2-2', kind: 'truefalse', prompt: 'True or False: 3/6 is equivalent to 1/2.', options: ['True', 'False'], correctIndex: 0, explanation: 'Dividing top and bottom of 3/6 by 3 gives 1/2.', hint: 'Is 3 exact half of 6?' },
    { id: 'w1n2-3', kind: 'fillblank', prompt: 'If 1 chocolate bar has 12 pieces and you eat 3 pieces, you ate 1/__ of the bar.', answer: '4', accepted: ['4', '1/4'], explanation: '3/12 reduces to 1/4!', hint: 'How many 3s fit into 12?' },
    { id: 'w1n2-4', kind: 'order', prompt: 'Order these fractions from SMALLEST to LARGEST:', items: ['1/2', '1/8', '1/4'], correctOrder: ['1/8', '1/4', '1/2'], explanation: 'Smaller denominator = larger piece when numerators are 1.', hint: 'Sharing among 8 gives smaller pieces than sharing among 2!' },
    { id: 'w1n2-5', kind: 'match', prompt: 'Match equivalent fractions:', pairs: [{ left: '1/2', right: '2/4' }, { left: '1/3', right: '2/6' }, { left: '3/4', right: '6/8' }], explanation: 'Multiplying numerator and denominator by 2 keeps value equal.', hint: 'Double both numbers on the left!' },
    { id: 'w1n2-6', kind: 'mcq', prompt: 'What is the bottom number of a fraction called?', options: ['Numerator', 'Denominator', 'Dividend', 'Factor'], correctIndex: 1, explanation: 'Denominator sits Down below the bar.', hint: 'D for Down = Denominator!' },
  ],
  'w1-n3': [
    { id: 'w1n3-1', kind: 'mcq', prompt: 'Which three things does a seed mainly need to sprout (germinate)?', options: ['Water, Air & Warmth', 'Ice, Plastic & Darkness', 'Paint, Sand & Oil', 'Salt, Vinegar & Rock'], correctIndex: 0, explanation: 'Seeds germinate when given moisture (water), oxygen (air), and suitable warmth.', hint: 'Think of soaking chana seeds in damp cotton.' },
    { id: 'w1n3-2', kind: 'truefalse', prompt: 'True or False: Coconut seeds can float and travel across water to new islands.', options: ['True', 'False'], correctIndex: 0, explanation: 'Fibrous coconut husks trap air so they float across seas!', hint: 'Think of coconut trees growing along beaches!' },
    { id: 'w1n3-3', kind: 'fillblank', prompt: 'The baby plant inside a seed is called an ____.', answer: 'embryo', accepted: ['embryo'], explanation: 'A seed protects a tiny baby plant (embryo) plus stored food.', hint: 'Starts with E (e-m-b-r-y-o).' },
    { id: 'w1n3-4', kind: 'order', prompt: 'Put plant growth in the right order:', items: ['Seedling grows leaves', 'Dry Seed', 'Root peeks out'], correctOrder: ['Dry Seed', 'Root peeks out', 'Seedling grows leaves'], explanation: 'First the seed absorbs water, then the tiny root emerges, then leafy shoots!', hint: 'Start with the seed before watering.' },
    { id: 'w1n3-5', kind: 'match', prompt: 'Match seed dispersal methods:', pairs: [{ left: 'Dandelion', right: 'Wind' }, { left: 'Coconut', right: 'Water' }, { left: 'Pea pod', right: 'Explosion' }], explanation: 'Plants disperse seeds creatively via wind, water, animals, or bursting pods!', hint: 'Light fluffy seeds fly in wind.' },
    { id: 'w1n3-6', kind: 'mcq', prompt: 'Which part of a seed stores food for the baby plant?', options: ['Cotyledon', 'Petal', 'Stomata', 'Bark'], correctIndex: 0, explanation: 'Cotyledons (seed leaves) hold stored food until green leaves form.', hint: 'Think of the two halves of a soaked gram seed!' },
  ],

  // WORLD 2 (Classes 5–7 Maths & Science — Foundation)
  'w2-n1': [
    { id: 'w2n1-1', kind: 'mcq', prompt: 'How is 75 paise written in rupees using decimals?', options: ['₹7.50', '₹0.75', '₹0.075', '₹75.0'], correctIndex: 1, explanation: '100 paise = ₹1, so 75 paise = 75/100 = ₹0.75.', hint: 'Divide 75 by 100.' },
    { id: 'w2n1-2', kind: 'truefalse', prompt: 'True or False: 0.5 equals 0.50.', options: ['True', 'False'], correctIndex: 0, explanation: 'Trailing zeros after the last non-zero decimal digit do not change the value.', hint: '5 tenths = 50 hundredths!' },
    { id: 'w2n1-3', kind: 'fillblank', prompt: 'Write 3/10 as a decimal: ____.', answer: '0.3', accepted: ['0.3', '.3'], explanation: '3 divided by 10 is three tenths (0.3).', hint: 'One zero in 10 means one digit after the decimal point.' },
    { id: 'w2n1-4', kind: 'order', prompt: 'Order from SMALLEST to LARGEST:', items: ['0.9', '0.09', '0.45'], correctOrder: ['0.09', '0.45', '0.9'], explanation: '0.09 (9 hundredths) < 0.45 < 0.90.', hint: 'Compare the tenths digit first!' },
    { id: 'w2n1-5', kind: 'match', prompt: 'Match decimals and fractions:', pairs: [{ left: '0.25', right: '1/4' }, { left: '0.5', right: '1/2' }, { left: '0.75', right: '3/4' }], explanation: 'Knowing quarter/half decimal equivalents saves time everywhere!', hint: 'Think of 25p, 50p, 75p out of 100p.' },
    { id: 'w2n1-6', kind: 'mcq', prompt: 'What is 1.4 + 2.35?', options: ['3.39', '3.75', '2.49', '4.75'], correctIndex: 1, explanation: 'Line up decimal points: 1.40 + 2.35 = 3.75.', hint: 'Think of 1.4 as 1.40!' },
  ],
  'w2-n2': [
    { id: 'w2n2-1', kind: 'mcq', prompt: 'Which green pigment traps sunlight inside plant leaves?', options: ['Hemoglobin', 'Chlorophyll', 'Starch', 'Glucose'], correctIndex: 1, explanation: 'Chlorophyll captures solar energy to power photosynthesis.', hint: 'Chlorophyll also gives leaves their green color!' },
    { id: 'w2n2-2', kind: 'truefalse', prompt: 'True or False: Tiny pores called stomata allow CO₂ to enter leaves.', options: ['True', 'False'], correctIndex: 0, explanation: 'Guard cells open and close stomata for gas exchange.', hint: 'Leaves breathe through tiny underside openings!' },
    { id: 'w2n2-3', kind: 'fillblank', prompt: 'During photosynthesis, plants release ____ gas that humans breathe.', answer: 'oxygen', accepted: ['oxygen', 'o2'], explanation: 'Photosynthesis converts CO₂ + water into glucose and oxygen!', hint: 'Starts with O.' },
    { id: 'w2n2-4', kind: 'match', prompt: 'Match plant helpers to their role:', pairs: [{ left: 'Chlorophyll', right: 'Captures sunlight' }, { left: 'Xylem', right: 'Carries water up' }, { left: 'Stomata', right: 'Lets gases in/out' }], explanation: 'Each plant tissue works together like an amazing factory!', hint: 'Roots send water upward through xylem tubes.' },
    { id: 'w2n2-5', kind: 'order', prompt: 'Order the photosynthesis flow:', items: ['Glucose & Oxygen produced', 'Roots absorb water & leaves take CO₂', 'Sunlight hits chlorophyll'], correctOrder: ['Roots absorb water & leaves take CO₂', 'Sunlight hits chlorophyll', 'Glucose & Oxygen produced'], explanation: 'Raw ingredients meet sunlight inside chloroplasts to produce food & O₂.', hint: 'First gather ingredients, then capture light!' },
    { id: 'w2n2-6', kind: 'mcq', prompt: 'Which chemical tests whether a leaf contains stored starch?', options: ['Iodine solution', 'Salt water', 'Baking soda', 'Vinegar'], correctIndex: 0, explanation: 'Iodine turns blue-black in the presence of starch.', hint: 'Used in school science labs on boiled de-starched leaves.' },
  ],
  'w2-n3': [
    { id: 'w2n3-1', kind: 'mcq', prompt: 'What is the perimeter of a square park of side 12 m?', options: ['24 m', '48 m', '144 m', '36 m'], correctIndex: 1, explanation: 'Perimeter = 4 × side = 4 × 12 = 48 m.', hint: 'Add all 4 equal sides around the square!' },
    { id: 'w2n3-2', kind: 'fillblank', prompt: 'Area of a rectangle 8 cm long and 5 cm wide is ____ sq cm.', answer: '40', accepted: ['40', '40 sq cm'], explanation: 'Area = length × breadth = 8 × 5 = 40 sq cm.', hint: 'Multiply 8 by 5.' },
    { id: 'w2n3-3', kind: 'truefalse', prompt: 'True or False: Perimeter measures the boundary length around a closed shape.', options: ['True', 'False'], correctIndex: 0, explanation: 'Perimeter is the total distance along the outer boundary.', hint: 'Think of building a fence around a garden.' },
    { id: 'w2n3-4', kind: 'image', visualKey: 'shapes-lagoon', prompt: 'Which shape in the lagoon has 4 equal sides and 4 right angles?', options: ['Circle', 'Triangle', 'Square', 'Pentagon'], correctIndex: 2, explanation: 'The purple square has 4 equal sides and four 90° corners.', hint: 'Look at the rightmost shape.' },
    { id: 'w2n3-5', kind: 'match', prompt: 'Match geometry formulas:', pairs: [{ left: 'Square Perimeter', right: '4 × side' }, { left: 'Rectangle Area', right: 'length × width' }, { left: 'Triangle Perimeter', right: 'sum of 3 sides' }], explanation: 'Clear formulas make geometry effortless.', hint: 'Perimeter always adds edges; area multiplies dimensions.' },
    { id: 'w2n3-6', kind: 'mcq', prompt: 'A rectangular garden has perimeter 30 m and length 10 m. What is its breadth?', options: ['5 m', '10 m', '20 m', '3 m'], correctIndex: 0, explanation: '2(10 + b) = 30 ⇒ 10 + b = 15 ⇒ b = 5 m.', hint: 'Half the perimeter is 15 m!' },
  ],

  // WORLD 3 (Classes 8–9 Maths & Science — Explorer)
  'w3-n1': [
    { id: 'w3n1-1', kind: 'mcq', prompt: 'Solve for x: 3x − 7 = 14', options: ['x = 5', 'x = 7', 'x = 21', 'x = 3'], correctIndex: 1, explanation: 'Add 7 to both sides: 3x = 21 ⇒ x = 7.', hint: 'Transpose −7 to the RHS as +7 first.' },
    { id: 'w3n1-2', kind: 'truefalse', prompt: 'True or False: A linear equation in one variable always has highest variable power equal to 1.', options: ['True', 'False'], correctIndex: 0, explanation: 'Degree 1 equations are called linear equations (e.g., ax + b = c).', hint: 'Notice the root word "line"—graph is a straight line!' },
    { id: 'w3n1-3', kind: 'fillblank', prompt: 'If 5(x − 2) = 20, then x = ____.', answer: '6', accepted: ['6'], explanation: 'Divide both sides by 5: x − 2 = 4 ⇒ x = 6.', hint: 'First divide 20 by 5!' },
    { id: 'w3n1-4', kind: 'order', prompt: 'Order the steps to solve 2x + 5 = 17:', items: ['Divide both sides by 2 to get x = 6', 'Subtract 5 from both sides to get 2x = 12', 'Start with 2x + 5 = 17'], correctOrder: ['Start with 2x + 5 = 17', 'Subtract 5 from both sides to get 2x = 12', 'Divide both sides by 2 to get x = 6'], explanation: 'Undo addition/subtraction first, then multiplication/division.', hint: 'Begin with the original equation.' },
    { id: 'w3n1-5', kind: 'match', prompt: 'Match word phrases to algebraic expressions:', pairs: [{ left: '5 more than twice x', right: '2x + 5' }, { left: 'Half of x minus 3', right: 'x/2 − 3' }, { left: 'Sum of two consecutive integers', right: 'n + (n + 1)' }], explanation: 'Translating sentences into equations solves word problems cleanly!', hint: '"Twice x" means 2x.' },
    { id: 'w3n1-6', kind: 'mcq', prompt: 'The perimeter of a rectangle is 42 cm and its length is 3 cm more than its breadth b. Which equation finds b?', options: ['2(b + 3 + b) = 42', 'b(b + 3) = 42', '2b + 3 = 42', '4b + 3 = 42'], correctIndex: 0, explanation: 'Perimeter = 2(length + breadth) = 2((b + 3) + b) = 42.', hint: 'Recall P = 2(l + b).' },
  ],
  'w3-n2': [
    { id: 'w3n2-1', kind: 'mcq', prompt: 'What is the SI unit of Pressure?', options: ['Newton (N)', 'Pascal (Pa)', 'Joule (J)', 'Watt (W)'], correctIndex: 1, explanation: 'Pressure = Force / Area = N/m² = Pascal (Pa).', hint: 'Named after scientist Blaise Pascal.' },
    { id: 'w3n2-2', kind: 'truefalse', prompt: 'True or False: Sharp knives cut more easily because smaller contact area produces larger pressure for the same force.', options: ['True', 'False'], correctIndex: 0, explanation: 'Since P = F/A, reducing contact area A sharply increases pressure P.', hint: 'Inverse relation between pressure and area!' },
    { id: 'w3n2-3', kind: 'fillblank', prompt: 'A 300 N crate rests on a 2 m² wooden base. Pressure on the floor = ____ Pa.', answer: '150', accepted: ['150', '150 Pa'], explanation: 'P = F / A = 300 / 2 = 150 Pa.', hint: 'Divide Force (300 N) by Area (2 m²).' },
    { id: 'w3n2-4', kind: 'mcq', prompt: 'Assertion–Reason: (A) Heavy trucks use wide or double tires. (R) Larger area increases pressure on the road.', options: ['Both A and R are true, R explains A', 'Both true, R does not explain A', 'A is true, R is false', 'A is false, R is true'], correctIndex: 2, explanation: 'Wide tires INCREASE area to REDUCE pressure on the road so A is true and R is false!', hint: 'Check whether larger area increases or decreases pressure.' },
    { id: 'w3n2-5', kind: 'match', prompt: 'Match friction types from strongest to weakest on the same surface:', pairs: [{ left: 'Static Friction', right: 'Before object starts sliding' }, { left: 'Sliding Friction', right: 'While dragging across surface' }, { left: 'Rolling Friction', right: 'Using wheels / ball bearings' }], explanation: 'Static > Sliding > Rolling friction is why wheels revolutionized transport!', hint: 'Rolling is always easiest.' },
    { id: 'w3n2-6', kind: 'mcq', prompt: 'As we climb higher up Mystery Mountains, atmospheric pressure:', options: ['Increases rapidly', 'Decreases with altitude', 'Remains infinite', 'Turns negative'], correctIndex: 1, explanation: 'Less air column lies above mountain peaks, lowering atmospheric pressure.', hint: 'Fewer air molecules press down above high peaks!' },
  ],
  'w3-n3': [
    { id: 'w3n3-1', kind: 'mcq', prompt: 'Which cell organelle is called the "powerhouse of the cell" because it releases ATP energy?', options: ['Ribosome', 'Mitochondria', 'Golgi body', 'Vacuole'], correctIndex: 1, explanation: 'Mitochondria carry out cellular respiration to synthesize ATP.', hint: 'Starts with M!' },
    { id: 'w3n3-2', kind: 'truefalse', prompt: 'True or False: Plant cells have a rigid cellulose cell wall outside their plasma membrane, while animal cells do not.', options: ['True', 'False'], correctIndex: 0, explanation: 'Cell walls give plant cells structural support and fixed shape.', hint: 'Think why trees stand upright without bones!' },
    { id: 'w3n3-3', kind: 'fillblank', prompt: 'The ____ controls genetic information (DNA) and cell activities like a command center.', answer: 'nucleus', accepted: ['nucleus'], explanation: 'The nucleus houses chromosomes and coordinates cell functions.', hint: 'Starts with N (n-u-c-l-e-u-s).' },
    { id: 'w3n3-4', kind: 'order', prompt: 'Order biological organization from SMALLEST to LARGEST:', items: ['Organ', 'Cell', 'Tissue'], correctOrder: ['Cell', 'Tissue', 'Organ'], explanation: 'Similar cells form tissues, and tissues combine to build organs!', hint: 'Cell is the basic unit of life.' },
    { id: 'w3n3-5', kind: 'match', prompt: 'Match cell organelles to their jobs:', pairs: [{ left: 'Chloroplast', right: 'Photosynthesis in plants' }, { left: 'Lysosome', right: 'Cellular waste cleanup' }, { left: 'Plasma Membrane', right: 'Selectively permeable gate' }], explanation: 'Every organelle specializes so the cell stays healthy!', hint: 'Chloroplasts contain green chlorophyll.' },
    { id: 'w3n3-6', kind: 'mcq', prompt: 'Who discovered and named "cells" while observing thin cork slices in 1665?', options: ['Robert Hooke', 'Isaac Newton', 'Charles Darwin', 'Marie Curie'], correctIndex: 0, explanation: 'Robert Hooke saw honeycomb-like rooms in cork under an early microscope.', hint: 'Look for Robert H.!' },
  ],

  // WORLD 4 (Class 9 Science & Maths — Explorer)
  'w4-n1': [
    { id: 'w4n1-1', kind: 'image', visualKey: 'rocket-forces', prompt: 'Why does an ISRO rocket accelerate upward when exhaust gases push downward?', options: ['Action & reaction act on two different bodies', 'Gravity stops working', 'Exhaust has zero mass', 'Air disappears'], correctIndex: 0, explanation: 'Exhaust gases push upward on the rocket while the rocket pushes gases downward.', hint: 'Forces on different bodies do not cancel out!' },
    { id: 'w4n1-2', kind: 'truefalse', prompt: 'True or False: Inertia of an object increases with its mass.', options: ['True', 'False'], correctIndex: 0, explanation: 'Mass is the quantitative measure of inertia.', hint: 'Compare pushing an empty cart vs. a loaded truck.' },
    { id: 'w4n1-3', kind: 'fillblank', prompt: 'A force of 20 N acts on a 4 kg block. Acceleration = ____ m/s².', answer: '5', accepted: ['5', '5 m/s2'], explanation: 'F = ma ⇒ a = F/m = 20/4 = 5 m/s².', hint: 'Divide Force (20) by Mass (4).' },
    { id: 'w4n1-4', kind: 'mcq', prompt: 'Assertion–Reason: (A) Passengers fall forward when a bus brakes suddenly. (R) Lower body stops while upper body stays in motion due to inertia.', options: ['Both A and R are true, and R explains A', 'Both true, R does not explain A', 'A true, R false', 'A false, R true'], correctIndex: 0, explanation: 'Inertia of motion keeps the upper body moving forward!', hint: 'Think of Newton’s First Law!' },
    { id: 'w4n1-5', kind: 'match', prompt: 'Match Newton’s Laws to their key idea:', pairs: [{ left: '1st Law', right: 'Inertia' }, { left: '2nd Law', right: 'F = ma' }, { left: '3rd Law', right: 'Action–Reaction' }], explanation: 'All three laws describe motion consistently across Earth and space.', hint: '2nd Law gives the exact formula for Force!' },
    { id: 'w4n1-6', kind: 'mcq', prompt: 'What is the SI unit of momentum?', options: ['kg·m/s', 'N/m', 'm/s²', 'Joule'], correctIndex: 0, explanation: 'p = m × v, so SI unit is kg·m/s.', hint: 'Multiply mass unit (kg) by velocity unit (m/s).' },
  ],
  'w4-n2': [
    { id: 'w4n2-1', kind: 'mcq', prompt: 'What is the degree of the polynomial 5x³ − 4x² + 7x − 2?', options: ['2', '3', '5', '1'], correctIndex: 1, explanation: 'Degree equals the highest power of x, which is 3.', hint: 'Look for the largest exponent on x.' },
    { id: 'w4n2-2', kind: 'fillblank', prompt: 'If p(x) = x² − 5x + 6, then p(2) = ____.', answer: '0', accepted: ['0'], explanation: '2² − 5(2) + 6 = 4 − 10 + 6 = 0! So x = 2 is a zero.', hint: 'Substitute x = 2 carefully.' },
    { id: 'w4n2-3', kind: 'truefalse', prompt: 'True or False: (x + y)² = x² + 2xy + y² is an algebraic identity.', options: ['True', 'False'], correctIndex: 0, explanation: 'It holds true for every real x and y.', hint: 'Expand (x + y)(x + y)!' },
    { id: 'w4n2-4', kind: 'mcq', prompt: 'Factorize x² − 9:', options: ['(x − 3)²', '(x − 3)(x + 3)', '(x + 9)(x − 1)', 'x(x − 9)'], correctIndex: 1, explanation: 'a² − b² = (a − b)(a + b) gives (x − 3)(x + 3).', hint: 'Note that 9 = 3².' },
    { id: 'w4n2-5', kind: 'match', prompt: 'Match polynomial types to their degree:', pairs: [{ left: 'Linear', right: 'Degree 1' }, { left: 'Quadratic', right: 'Degree 2' }, { left: 'Cubic', right: 'Degree 3' }], explanation: 'Polynomial classification follows the highest variable power.', hint: 'Quadratic means degree 2!' },
    { id: 'w4n2-6', kind: 'mcq', prompt: 'By Remainder Theorem, dividing x² + 3x + 2 by (x − 1) leaves remainder:', options: ['0', '4', '6', '2'], correctIndex: 2, explanation: 'Remainder = p(1) = 1 + 3 + 2 = 6.', hint: 'Evaluate p(1)!' },
  ],
  'w4-n3': [
    { id: 'w4n3-1', kind: 'mcq', prompt: 'What is the molar mass of Water (H₂O)? (H = 1 u, O = 16 u)', options: ['17 g/mol', '18 g/mol', '20 g/mol', '34 g/mol'], correctIndex: 1, explanation: '2(1) + 16 = 18 g/mol.', hint: 'Add 2 Hydrogens and 1 Oxygen!' },
    { id: 'w4n3-2', kind: 'truefalse', prompt: 'True or False: 1 mole of any substance contains 6.022 × 10²³ particles.', options: ['True', 'False'], correctIndex: 0, explanation: 'That is Avogadro’s constant N_A.', hint: 'Remember Avogadro’s number!' },
    { id: 'w4n3-3', kind: 'fillblank', prompt: 'How many moles are present in 36 g of H₂O? ____ moles.', answer: '2', accepted: ['2', '2 moles'], explanation: 'n = mass / molar mass = 36 / 18 = 2 moles.', hint: 'Divide 36 by 18.' },
    { id: 'w4n3-4', kind: 'match', prompt: 'Match elements to chemical symbols:', pairs: [{ left: 'Sodium', right: 'Na' }, { left: 'Potassium', right: 'K' }, { left: 'Iron', right: 'Fe' }], explanation: 'Many symbols derive from Latin names like Natrium, Kalium & Ferrum!', hint: 'Natrium starts with Na.' },
    { id: 'w4n3-5', kind: 'mcq', prompt: 'The chemical formula of Calcium Oxide (Ca²⁺ and O²⁻) is:', options: ['Ca₂O', 'CaO₂', 'CaO', 'Ca₂O₂'], correctIndex: 2, explanation: 'Equal +2 and −2 charges balance 1:1 as CaO.', hint: 'Criss-cross +2 and -2 and simplify.' },
    { id: 'w4n3-6', kind: 'mcq', prompt: 'Law of Conservation of Mass states that in a chemical reaction, total mass:', options: ['Increases', 'Decreases', 'Remains constant', 'Becomes zero'], correctIndex: 2, explanation: 'Atoms rearrange without being created or destroyed.', hint: 'Antoine Lavoisier proved reactants mass = products mass!' },
  ],

  // WORLD 5 (Class 10 Board Bridge — Explorer)
  'w5-n1': [
    { id: 'w5n1-1', kind: 'mcq', prompt: 'For quadratic equation ax² + bx + c = 0 (a ≠ 0), when are roots real and equal?', options: ['b² − 4ac > 0', 'b² − 4ac = 0', 'b² − 4ac < 0', 'a + b + c = 0'], correctIndex: 1, explanation: 'Discriminant D = b² − 4ac = 0 collapses the ±√D term to give equal roots x = −b / 2a.', hint: 'When √D = 0, both roots match!' },
    { id: 'w5n1-2', kind: 'truefalse', prompt: 'True or False: The equation x² + 4 = 0 has two distinct real roots.', options: ['True', 'False'], correctIndex: 1, explanation: 'D = 0² − 4(1)(4) = −16 < 0, so it has no real roots (only imaginary).', hint: 'Can the square of a real number ever equal −4?' },
    { id: 'w5n1-3', kind: 'fillblank', prompt: 'Compute the discriminant D = b² − 4ac of 2x² − 5x + 3 = 0: D = ____.', answer: '1', accepted: ['1'], explanation: 'D = (−5)² − 4(2)(3) = 25 − 24 = 1.', hint: 'Compute 25 − 24 carefully!' },
    { id: 'w5n1-4', kind: 'mcq', prompt: 'Find the positive root of x² − 5x + 6 = 0:', options: ['Both 2 and 3', 'Only 6', 'Only −2', '0 and 1'], correctIndex: 0, explanation: '(x − 2)(x − 3) = 0 gives positive roots x = 2 and x = 3.', hint: 'Split −5x into −2x − 3x!' },
    { id: 'w5n1-5', kind: 'match', prompt: 'Match Discriminant D values to root nature:', pairs: [{ left: 'D > 0', right: 'Two distinct real roots' }, { left: 'D = 0', right: 'Two equal real roots' }, { left: 'D < 0', right: 'No real roots' }], explanation: 'Checking D first prevents wasted quadratic formula work!', hint: 'Negative square root → no real roots.' },
    { id: 'w5n1-6', kind: 'mcq', prompt: 'If α and β are roots of x² − 7x + 12 = 0, what is α + β?', options: ['−7', '7', '12', '−12'], correctIndex: 1, explanation: 'Sum of roots = −b/a = −(−7)/1 = 7.', hint: 'Check the sign: α + β = −b/a.' },
  ],
  'w5-n2': [
    { id: 'w5n2-1', kind: 'mcq', prompt: 'Why must chemical equations be balanced?', options: ['To conserve total mass & atom count', 'To change element symbols', 'To speed up cooling', 'To increase density'], correctIndex: 0, explanation: 'Law of Conservation of Mass requires equal atoms of each element on both sides.', hint: 'Atoms cannot vanish or appear from nowhere!' },
    { id: 'w5n2-2', kind: 'truefalse', prompt: 'True or False: In CuO + H₂ → Cu + H₂O, Copper(II) Oxide gets reduced while H₂ gets oxidized.', options: ['True', 'False'], correctIndex: 0, explanation: 'CuO loses oxygen (reduced) and H₂ gains oxygen (oxidized)—a classic redox reaction!', hint: 'OIL RIG or Oxygen gain/loss rule!' },
    { id: 'w5n2-3', kind: 'fillblank', prompt: 'Balance H₂ + O₂ → H₂O by filling the H₂O coefficient: 2 H₂ + O₂ → ____ H₂O.', answer: '2', accepted: ['2'], explanation: '4 H atoms and 2 O atoms balance cleanly with 2 H₂O!', hint: 'Count Oxygen atoms on the left side.' },
    { id: 'w5n2-4', kind: 'mcq', prompt: 'Which reaction type occurs when Zinc displaces Copper from CuSO₄: Zn + CuSO₄ → ZnSO₄ + Cu?', options: ['Combination', 'Decomposition', 'Single Displacement', 'Precipitation'], correctIndex: 2, explanation: 'More reactive Zinc displaces less reactive Copper from its salt solution.', hint: 'Compare the reactivity series: Zn is above Cu!' },
    { id: 'w5n2-5', kind: 'match', prompt: 'Match reaction types to examples:', pairs: [{ left: 'Combination', right: 'CaO + H₂O → Ca(OH)₂' }, { left: 'Thermal Decomposition', right: 'CaCO₃ → CaO + CO₂' }, { left: 'Double Displacement', right: 'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl' }], explanation: 'Recognizing the 4 core reaction patterns makes Board Chemistry smooth!', hint: 'Combination builds 1 product from 2 reactants.' },
    { id: 'w5n2-6', kind: 'mcq', prompt: 'A reaction that releases heat to its surroundings (like respiration or burning natural gas) is called:', options: ['Endothermic', 'Exothermic', 'Photolytic', 'Neutral'], correctIndex: 1, explanation: 'Exo = heat exits into surroundings!', hint: 'Think "Exit" = Exo.' },
  ],
  'w5-n3': [
    { id: 'w5n3-1', kind: 'mcq', prompt: 'In a right-angled triangle, what is sin θ equal to?', options: ['Adjacent / Hypotenuse', 'Opposite / Hypotenuse', 'Opposite / Adjacent', 'Hypotenuse / Opposite'], correctIndex: 1, explanation: 'SOH-CAH-TOA: sin θ = Perpendicular (Opposite) / Hypotenuse.', hint: 'Remember Pandit Badri Prasad Har Har Bole!' },
    { id: 'w5n3-2', kind: 'truefalse', prompt: 'True or False: sin²θ + cos²θ = 1 holds true for every angle θ.', options: ['True', 'False'], correctIndex: 0, explanation: 'Directly follows from Pythagoras’ theorem on a unit right triangle.', hint: 'First fundamental trigonometric identity!' },
    { id: 'w5n3-3', kind: 'fillblank', prompt: 'A tower casts a shadow equal to its own height. Angle of elevation of the Sun = ____ degrees.', answer: '45', accepted: ['45', '45°', '45 deg'], explanation: 'tan θ = height / shadow = 1 ⇒ θ = 45°.', hint: 'Which angle has tan θ = 1?' },
    { id: 'w5n3-4', kind: 'order', prompt: 'Order values of sin θ from SMALLEST to LARGEST:', items: ['sin 90°', 'sin 30°', 'sin 0°'], correctOrder: ['sin 0°', 'sin 30°', 'sin 90°'], explanation: 'sin 0° = 0 < sin 30° = 0.5 < sin 90° = 1.', hint: 'sin increases smoothly from 0° to 90°!' },
    { id: 'w5n3-5', kind: 'match', prompt: 'Match standard trigonometric values:', pairs: [{ left: 'sin 30°', right: '1/2' }, { left: 'cos 60°', right: '1/2' }, { left: 'tan 45°', right: '1' }], explanation: 'Complementary angles give sin 30° = cos 60° = 1/2!', hint: 'sin θ = cos(90° − θ).' },
    { id: 'w5n3-6', kind: 'mcq', prompt: 'If tan A = 3/4 in a right triangle, what is sec A?', options: ['4/5', '5/4', '5/3', '3/5'], correctIndex: 1, explanation: 'With 3–4–5 triangle, hypotenuse = 5, base = 4 ⇒ cos A = 4/5 ⇒ sec A = 5/4.', hint: 'Use sec²A = 1 + tan²A = 1 + 9/16 = 25/16!' },
  ],

  // WORLD 6 (Class 11 Maths, Physics, Chemistry — Achiever)
  'w6-n1': [
    { id: 'w6n1-1', kind: 'mcq', prompt: 'If n(A) = 20, n(B) = 15, and n(A ∩ B) = 5, find n(A ∪ B):', options: ['40', '30', '25', '35'], correctIndex: 1, explanation: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 20 + 15 − 5 = 30.', hint: 'Subtract the overlap so it is not counted twice.' },
    { id: 'w6n1-2', kind: 'truefalse', prompt: 'True or False: The empty set ∅ is a subset of every set.', options: ['True', 'False'], correctIndex: 0, explanation: 'Vacuously every element of ∅ belongs to any set A.', hint: 'Check total subsets formula 2^n—∅ is always included!' },
    { id: 'w6n1-3', kind: 'fillblank', prompt: 'A set with 4 elements has ____ total subsets.', answer: '16', accepted: ['16'], explanation: 'Number of subsets = 2^n = 2^4 = 16.', hint: 'Compute 2⁴.' },
    { id: 'w6n1-4', kind: 'mcq', prompt: 'Which relation on real numbers is a function?', options: ['One x maps to two y values', 'Every x in domain has exactly one unique y', 'Vertical line intersects twice', 'Domain is undefined'], correctIndex: 1, explanation: 'A function assigns each domain input exactly one output.', hint: 'Think of the vertical line test!' },
    { id: 'w6n1-5', kind: 'match', prompt: 'Match Set notation symbols:', pairs: [{ left: 'A ∪ B', right: 'Union (OR)' }, { left: 'A ∩ B', right: 'Intersection (AND)' }, { left: "A'", right: 'Complement' }], explanation: 'Clear set algebra powers probability and calculus!', hint: 'Intersection means elements common to both.' },
    { id: 'w6n1-6', kind: 'mcq', prompt: 'What is the domain of f(x) = 1 / (x − 3) on ℝ?', options: ['ℝ', 'ℝ − {3}', 'ℝ − {0}', '(3, ∞)'], correctIndex: 1, explanation: 'Denominator cannot be zero, so x ≠ 3.', hint: 'Set x − 3 ≠ 0.' },
  ],
  'w6-n2': [
    { id: 'w6n2-1', kind: 'mcq', prompt: 'At what launch angle θ does a projectile achieve MAXIMUM horizontal range on level ground?', options: ['30°', '45°', '60°', '90°'], correctIndex: 1, explanation: 'Range R = (u² sin 2θ)/g is maximum when sin 2θ = 1 ⇒ 2θ = 90° ⇒ θ = 45°.', hint: 'Maximize sin(2θ)!' },
    { id: 'w6n2-2', kind: 'truefalse', prompt: 'True or False: At the highest point of a projectile trajectory, vertical velocity component v_y = 0.', options: ['True', 'False'], correctIndex: 0, explanation: 'Vertical velocity momentarily pauses at peak while horizontal v_x remains u cosθ.', hint: 'Does acceleration due to gravity stop at the peak? No, only v_y becomes 0!' },
    { id: 'w6n2-3', kind: 'fillblank', prompt: 'A ball is thrown vertically up at 20 m/s (g = 10 m/s²). Time to reach peak = ____ s.', answer: '2', accepted: ['2', '2s', '2 s'], explanation: 'v = u − gt ⇒ 0 = 20 − 10t ⇒ t = 2 s.', hint: 'Use v = u - gt with v = 0.' },
    { id: 'w6n2-4', kind: 'mcq', prompt: 'Assertion–Reason: (A) Two projectiles launched at 30° and 60° with same speed have equal range. (R) sin(2×30°) = sin(2×60°) = sin 60°.', options: ['Both A and R true, R explains A', 'Both true, R does not explain A', 'A true, R false', 'A false, R true'], correctIndex: 0, explanation: 'Complementary angles θ and (90° − θ) yield identical range!', hint: 'Compare sin(60°) and sin(120°).' },
    { id: 'w6n2-5', kind: 'match', prompt: 'Match projectile formulas:', pairs: [{ left: 'Time of Flight', right: '2u sinθ / g' }, { left: 'Max Height', right: 'u² sin²θ / 2g' }, { left: 'Horizontal Range', right: 'u² sin2θ / g' }], explanation: 'Master these three equations for Class 11 Kinematics.', hint: 'Max height has 2g in denominator and sin²θ.' },
    { id: 'w6n2-6', kind: 'mcq', prompt: 'Horizontal acceleration of a projectile (neglecting air drag) is:', options: ['9.8 m/s²', 'Zero', 'u cosθ', '−9.8 m/s²'], correctIndex: 1, explanation: 'Gravity acts purely vertically, so a_x = 0.', hint: 'Is there any horizontal force after launch?' },
  ],
  'w6-n3': [
    { id: 'w6n3-1', kind: 'mcq', prompt: 'Which quantum number determines the shape of an atomic orbital?', options: ['Principal (n)', 'Azimuthal (l)', 'Magnetic (m_l)', 'Spin (m_s)'], correctIndex: 1, explanation: 'Azimuthal quantum number l (0=s spherical, 1=p dumbbell, 2=d) defines orbital shape.', hint: 'l = 0, 1, 2... corresponds to s, p, d subshells.' },
    { id: 'w6n3-2', kind: 'truefalse', prompt: 'True or False: An orbital can hold a maximum of 2 electrons with opposite spins.', options: ['True', 'False'], correctIndex: 0, explanation: 'Pauli Exclusion Principle forbids identical four quantum numbers.', hint: 'Think of Pauli’s rule!' },
    { id: 'w6n3-3', kind: 'fillblank', prompt: 'For principal shell n = 3, the maximum total number of electrons (2n²) is ____.', answer: '18', accepted: ['18'], explanation: '2 × (3)² = 2 × 9 = 18 electrons.', hint: 'Calculate 2 × 3².' },
    { id: 'w6n3-4', kind: 'order', prompt: 'Order subshells by increasing energy (Aufbau Principle):', items: ['3s', '1s', '2p'], correctOrder: ['1s', '2p', '3s'], explanation: 'By (n + l) rule: 1s(1) < 2p(3) < 3s(3, higher n).', hint: '1s always fills first!' },
    { id: 'w6n3-5', kind: 'match', prompt: 'Match subshell l values to orbital counts:', pairs: [{ left: 's (l=0)', right: '1 orbital (2 e⁻)' }, { left: 'p (l=1)', right: '3 orbitals (6 e⁻)' }, { left: 'd (l=2)', right: '5 orbitals (10 e⁻)' }], explanation: 'Number of orbitals per subshell = 2l + 1.', hint: 'Count boxes: s has 1, p has 3, d has 5!' },
    { id: 'w6n3-6', kind: 'mcq', prompt: 'Which rule states electrons fill degenerate orbitals singly with parallel spins before pairing?', options: ['Hund’s Rule', 'Heisenberg Principle', 'Bohr Postulate', 'Dalton Law'], correctIndex: 0, explanation: 'Hund’s Rule of Maximum Multiplicity minimizes electron–electron repulsion.', hint: 'Seats on a bus rule: one per seat before sharing!' },
  ],
  ...WORLD_1_TO_3_QUESTIONS,
  ...WORLD_4_TO_6_QUESTIONS,
};
