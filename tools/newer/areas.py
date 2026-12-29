from lists import *
A_EP="Ethics and political philosophy"; A_MK="Mind, language and knowledge"; A_SL="Science, logic and metaphysics"
A_HI="History of philosophy"; A_AR="Art and religion"; A_CO="Continental philosophy"; A_RW="Race, empire and the wider world"; A_TE="Technology"
onmap_area = {
A_EP:"Elizabeth Anderson, Kwame Anthony Appiah, Seyla Benhabib, Nick Bostrom, Jonathan Dancy, Stephen Darwall, David Enoch, Nancy Fraser, Joseph Heath, Axel Honneth, Christine Korsgaard, William MacAskill, Kate Manne, David Miller, Onora O’Neill, Philippe Van Parijs, Philip Pettit, Peter Railton, Michael Smith, Amia Srinivasan, Jason Stanley, Tommie Shelby, J. David Velleman, Jeremy Waldron, Susan Wolf, Elinor Ostrom",
A_MK:"Peter Carruthers, David Chalmers, Andy Clark, Miranda Fricker, Terence Horgan, Daniel Kahneman, Shaun Nichols, David Papineau, Laurie Ann Paul, Scott Soames, Ernest Sosa, Galen Strawson, Michael Tye, Timothy Williamson, Robert Brandom, John Hawthorne, Sally Haslanger",
A_SL:"Johan van Benthem, John Dupré, Kit Fine, Michael Friedman, Peter Godfrey-Smith, Philip Kitcher, Helen Longino, E. J. Lowe, Tim Maudlin, Gideon Rosen, Jonathan Schaffer, Stewart Shapiro, Theodore Sider, Brian Skyrms, Kim Sterelny, James Woodward, Crispin Wright, Stephen Yablo, Edward N. Zalta, Karen Barad",
A_HI:"Julia Annas, Allen Wood",
A_AR:"Eleonore Stump, Nicholas Wolterstorff, Abdolkarim Soroush, Taha Abderrahmane",
A_CO:"Giorgio Agamben, Sara Ahmed, Rosi Braidotti, Markus Gabriel, David Graeber, Byung-Chul Han, Graham Harman, Jean-Luc Marion, Quentin Meillassoux, Jean-Luc Nancy, Antonio Negri, Jacques Rancière, Isabelle Stengers, Bernard Stiegler, Karatani Kōjin, Talal Asad, Saba Mahmood",
A_RW:"Linda Martín Alcoff, Dipesh Chakrabarty, Souleymane Bachir Diagne, Jonardon Ganeri, Jay L. Garfield, Lewis Gordon, Saidiya Hartman, María Lugones, Achille Mbembe, Walter Mignolo, Charles W. Mills, Oyèrónkẹ́ Oyěwùmí, Aníbal Quijano, Cornel West, Zhao Tingyang",
}
new_map = {"Ethics and politics":A_EP,"Mind and knowledge":A_MK,"Science, logic and art":A_SL,"History of philosophy":A_HI,"Continental":A_CO,"Race, empire and the wider world":A_RW,"Religion":A_AR}
cut_map = {"Ethics":A_EP,"Politics, law and economics":A_EP,"Mind, language and knowledge":A_MK,"Science, logic and metaphysics":A_SL,"History of philosophy":A_HI,"Art and religion":A_AR,"Continental":A_CO,"Race, empire and the wider world":A_RW,"Technology":A_TE}
override = {"Kendall Walton":A_AR,"Noël Carroll":A_AR,"Bernard Suits":A_AR,"Wang Hui":A_RW,"Ifeanyi Menkiti":A_RW,"Peter Kivy":A_AR,
 "Robert Pippin":A_HI,"Myles Burnyeat":A_HI}
added12_area = {"P. M. S. Hacker":A_HI,"James Conant":A_HI,"Robert Audi":A_EP,"Robert Spaemann":A_EP,"Michael Della Rocca":A_HI,"Christian List":A_EP,
 "Sebastian Rödl":A_MK,"Michael Thompson":A_EP,"Philippe Descola":A_RW,"François Jullien":A_RW,"André Comte-Sponville":A_CO,"Susan Stryker":A_CO}
sp=lambda s:[x.strip() for x in s.split(",")]
area={}
for a,s in onmap_area.items():
    for x in sp(s): area[x]=a
for k,s in new.items():
    for x in sp(s): area[x]=new_map[k]
for k,s in cut.items():
    for x in sp(s): area[x]=cut_map[k]
area.update(added12_area); area.update(override)
om=sp(onmap); nw=[x for v in new.values() for x in sp(v)]; ct=[x for v in cut.values() for x in sp(v)]
final=om+nw+[x for x in ct if x not in left_out13]+added12
final=[x for x in final if x not in drop6]+back6
missing=[x for x in om if x not in area]
