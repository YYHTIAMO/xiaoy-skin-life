export const journeyEntries = [
  {
    year: '起点阶段',
    age: '23岁',
    title: '考研期间：下巴痘初现',
    context: '备考节奏紧张，压力和作息变化首先反映在下巴，痘痘还没有发展到全脸。',
    action: '开始留意皮肤变化，也尝试寻找适合自己的应对方式。',
    result: '状态仍有反复，但这成为认真认识皮肤的起点。',
    lesson: '皮肤变化不只发生在表面，也需要回看当时的生活。'
  },
  {
    year: '被录取与研一',
    age: '读研第一年',
    title: '时轻时重地反复长痘',
    context: '被录取和进入研一后，痘痘不再只集中在下巴，而是在不同阶段反复出现。',
    action: '留下不同时期的照片，开始观察作息、压力与皮肤反应。',
    result: '照片里的状态并不一样，也更真实地呈现了反复长痘的过程。',
    lesson: '先观察诱因，比急着尝试更多方法更重要。'
  },
  {
    year: '论文写作阶段',
    age: '读研写论文期间',
    title: '刷酸后的爆发期',
    context: '写论文期间压力和作息波动明显，刷酸后皮肤也经历了一次严重爆发。',
    action: '面对明显变化，重新审视刷酸方式与当时的生活状态。',
    result: '这是整个读研阶段皮肤状态最严重的一次，也成为后来谨慎刷酸的重要转折。',
    lesson: '时间上的同时发生不等于单一因果，但皮肤的强烈反馈值得认真对待。'
  },
  {
    year: '尝试阶段',
    age: '持续探索时',
    title: '找到合适的刷酸方式',
    context: '经过反复尝试，开始更谨慎地理解皮肤反馈。',
    action: '找到适合自己的刷酸方式，并坚持循序渐进地观察。',
    result: '减少盲目折腾后，皮肤变化变得更容易判断。',
    lesson: '适合自己和保持耐心，比照搬别人的步骤更关键。'
  },
  {
    year: '调整阶段',
    age: '建立节奏时',
    title: '调整饮食与运动',
    context: '意识到稳定不能只依靠单一的护肤步骤。',
    action: '逐步调整饮食与运动，让生活节奏更规律、更可持续。',
    result: '身体感受和皮肤状态都开始朝更稳定的方向变化。',
    lesson: '长期可执行的小改变，比短期用力更有意义。'
  },
  {
    year: '稳定阶段',
    age: '现在',
    title: '压力情绪改善、皮肤稳定',
    context: '生活仍有忙碌的时候，但对压力和情绪有了更多觉察。',
    action: '延续温和护理与规律生活，在波动时及时调整节奏。',
    result: '皮肤逐渐稳定，也更愿意自然地面对自己的脸。',
    lesson: '稳定不是永不波动，而是知道怎样照顾并接纳自己。'
  }
];

export const methodCategories = [
  {
    id: 'skincare',
    title: '护肤：观察耐受，少做叠加',
    summary: '我把刷酸当作需要持续观察的个人尝试，而不是可以照搬的固定步骤。',
    points: [
      '记录使用前后的干燥、刺痛、泛红与爆痘变化，给判断留下依据。',
      '每次只调整一个变量，根据自己的耐受逐步调整，不追求立刻见效。',
      '皮肤不适时停止叠加其他刺激，把恢复稳定放在继续尝试之前。'
    ],
    caution: '这是我的个人记录框架，不是浓度、频次或产品建议；明显不适或持续恶化时应停止尝试并咨询皮肤科医生。'
  },
  {
    id: 'emotion',
    title: '情绪：打断压力循环',
    summary: '压力让我难以入睡，失眠又放大焦虑和皮肤波动；我开始把它们看作一个循环。',
    points: [
      '记录压力、睡眠和皮肤状态，辨认容易互相影响的时段。',
      '忙碌时主动简化安排，先为睡眠和休息留出稳定空间。',
      '不把一次爆痘当作失败，避免焦虑驱动下反复更换方法。'
    ],
    caution: '情绪照顾只能分享个人调整经验，不能替代心理或医疗支持；长期失眠、情绪困扰或生活明显受影响时应寻求专业帮助。'
  },
  {
    id: 'lifestyle',
    title: '生活：找到可持续的节奏',
    summary: '我没有寻找一份万能清单，而是用记录理解饮食、运动和作息怎样影响自己。',
    points: [
      '记录饮食与皮肤变化，不因单次巧合就匆忙删掉某类食物。',
      '选择能够长期坚持的运动方式，关注身体感受而不是短期用力。',
      '尽量保持稳定作息，在波动时期优先恢复日常节奏。'
    ],
    caution: '生活方式与皮肤状态因人而异，这些做法不是饮食处方或治疗方案；出现明显身体不适或皮肤问题时请咨询专业医生。'
  }
];

export const articles = [
  {
    slug: 'stress-acne-observation',
    title: '压力痘：我怎样观察皮肤与情绪的关系',
    excerpt: '从备考时期的反复开始，记录压力、作息和皮肤变化，而不是急着归因。',
    category: 'emotion',
    status: 'draft'
  },
  {
    slug: 'acid-care-detours',
    title: '刷酸走过的弯路：少一点叠加，多一点耐心',
    excerpt: '回看那些操之过急的尝试，以及我如何逐步建立更谨慎的观察方式。',
    category: 'skincare',
    status: 'draft'
  },
  {
    slug: 'thesis-insomnia',
    title: '论文期失眠：当压力和皮肤互相影响',
    excerpt: '记录忙碌、睡眠和焦虑形成循环时，我怎样先为休息留出空间。',
    category: 'emotion',
    status: 'draft'
  },
  {
    slug: 'product-notes',
    title: '我的产品记录方法：一次只观察一个变量',
    excerpt: '一套简单的个人记录框架，帮助我减少频繁更换和无依据的判断。',
    category: 'skincare',
    status: 'draft'
  },
  {
    slug: 'food-changes',
    title: '饮食变化记录：不把一次巧合当作结论',
    excerpt: '我如何长期记录饮食与身体感受，避免因为短期波动过度限制自己。',
    category: 'lifestyle',
    status: 'draft'
  },
  {
    slug: 'sustainable-exercise',
    title: '运动习惯：找到可以持续的节奏',
    excerpt: '比起短期用力，我更在意运动怎样成为生活中稳定、舒服的一部分。',
    category: 'lifestyle',
    status: 'draft'
  }
];

export function filterArticles(category) {
  return category === 'all' ? articles : articles.filter((article) => article.category === category);
}
