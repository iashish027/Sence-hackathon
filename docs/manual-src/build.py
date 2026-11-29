import sys
from reportlab.platypus import NextPageTemplate, PageBreak, Paragraph, Spacer
from lib import ManualDoc, Story, make_toc, S, md, Rule
import part1, part2, part3, part4, part5, part6, part7

out = sys.argv[1]
st = Story()
st.append(NextPageTemplate("body"))
st.append(PageBreak())
st.append(Paragraph("Contents", S["h1"]))
st.append(Rule())
st.append(Spacer(1, 6))
st.append(make_toc())
for part in (part1, part2, part3, part4, part5, part6, part7):
    part.add(st)
doc = ManualDoc(out, "Sense - Backend Implementation Manual")
doc.multiBuild(st)
print("pages:", doc.page)
