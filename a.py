import matplotlib.pyplot as plt
from matplotlib_venn import venn3

# Create a Venn diagram for three sets: 
# 1. AI-driven recruitment
# 2. Career dashboard
# 3. Mock interview platform

venn = venn3(subsets=(1, 1, 1, 1, 1, 1, 1),
             set_labels=('AI-Driven Recruitment', 'Career Dashboard', 'Mock Interview Platform'))

# Set colors for the Venn diagram
venn.get_label_by_id('100').set_text('AI-Credibility Scoring')
venn.get_label_by_id('010').set_text('Career Insights & Resume Tools')
venn.get_label_by_id('001').set_text('Real-time Interviewing')
venn.get_label_by_id('110').set_text('AI Matchmaking & Resume Scoring')
venn.get_label_by_id('011').set_text('Career Growth & Interview Prep')
venn.get_label_by_id('101').set_text('Skill-based Job Matching')
venn.get_label_by_id('111').set_text('Complete Hiring Experience')

# Show the plot
plt.title("Venn Diagram of Moronss AI-Recruitment Marketplace Features")
plt.show()
