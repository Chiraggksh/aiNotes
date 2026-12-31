
/* basics of python:

interpreted vs compiled language...
what happens when u run python script....

2 steps: compiled to bytecode....py file python puri script ko compile krega into intermediate form called bytecode .pyc file
         happens all at one...not machine code but lower level code that interpretor understands

         then python virtual machine takes over, byte code executed line by line runtime during
         thats why interpreted language
         baaki lang me bytecode and then directly to machine code hence they are fast

         thats why photon on databricks as c++ as base faster

print() and combine texts, f format...what is separate using delimiter...:  print(text1,text2,text3 sep='$') ye mu    
print() in next lineee so u can do print('''  jhbwjhbghjrbgwjgw''') bss isme likhdenaa
same codes in one code ni lgaa sktee aap....escape characters hote h  'chirag' hoga to aage piche ek orr lgadoww hojaegaaa....simplest way is to use alternate codesss
or even back slash as escape characters

variables you knw, just ki same datatypes variable hi combine hoskte h vse ni
you can also do x,y,z=10,5,6
also x=y=z=20

multiline code: suppose koi code a=10+20+30+\ -- ye backslash lgana zruriii h
                                    40+50

type casting, implicit and explicit...implicit eg: 10+10.5 kroge to 20.5 krdegaa khudsee

string and indexing in strings, slicing in strings, by defauly a[:]

String methods eg: upper,lower,initcap, replace::-> str.upper(), str.lower(), .capitalize(), str.replace("chi","chu") 
separate using delimiter even of space: str.split(" ")

suppose file h and check krna h to .csv dkhnaa h to if(file.endswith(".csv")) or .startswith vgravgraaa

to check word counts :: print(str.count('Ansh'))
str.isnumeric()....str.isalpha.   .isalnum()...these is functions work only on strings

if,elif,else....nested me if lgaogee to u can generate by if not elif

loops: if in list, range function 

datastructures: lists, tuples, sets, dictionary etcetc

list: [1,2,3,4,[5,6,7],"chirag",'v'] aisaa likhskte h : indexing and slicing ....

       jb sliving me -3 krte h to it works like len-3
       to add: list.append(3) as list are mutable
       to insert at fix indx: list.insert(1,val)
       to delete the last or index: list.pop() by end
       to reverse list: list.reverse() or reversed(my_list) for runtimee or list[::-1]
       list comprehension: [i*i for i in list if (i%2)==0 if(i!=6)]

dictionary: another important: key value in form of json
            dict['x']
            dict.pop('z')
            dict.keys() and dict.values() aisa krrskte h hum and dict.items()
            nested dictionary:dict['x']['b'] etcc aisaa krskte h

sets: unique non duplicates value....{} aisaa hota h 
      mainly sets operation krskte ho ap
 
tuple: (1,2,3,4,5) same as list....convert tuple into list and then apply in that and can convert back
       to convert into list = list(tup)
       list: tuple(list) aisaa krrskteee h hum

Functions working and types of parameters

new lambda functions: jse kwargs likhte ho....functions ko change krskte ho addition=lambda x,y: x+y (simple like return x+y)
light weight functionss

map, filter and reduce functions 
koi list h uspe vo function lgaanaa h iterable...so how will u....

we can take func ki list argument me lelooo but we can make these function to perform each item in that list....

list pee krnaa ho to aisa func bnaya that takes list as argument and then return square of it as list....
bs iske alvaaa function sq for an element.....and then result=list(map(funcuwrote, list)).....list me convert ni kroge to map object bnega to cast krdenaa

filter: if aisa func that is returning based on only one condition....or any otherwise nott then map lgadooo
filter ni lgaoge map lgaogee tooo none degaaa.....so filter helps only to remove none

reduce krnaa hoo.....suppose same logic p u taking function me 2 arguments and then returning a+b but u are doing with map.....
to errror degaa

reduce doesnt work on each item....it reduce the list on adjacent items....

from functools import reduce

and then func(a,b)

exceptional handling::::

try except method likhtee h hum.....ki jo hmne logic lgaya particular vo baaki lines se block naa kre....baaki sb apne sath execute hotee rhee
if it throws error 

try: pura code likhooo

except: print(enfewknfkjfnwkj)

or advanced version: except Exception as e: print(e)

f strings you knoww alreadyy well

so this thing imp finally: runs always...always check only after try and except....to close resources

functions return only 1 time....so
func bnaya and usme try jse hi return agyaaa.....to usi time return krdegaaaa
if u really want ki aage vaala b chlee to finally me rkhdo chahe return ho naa ho function me b finally krega kaam

global var in function:
print(x) in func that is outside func to aap krrskte ho...lexical scope....local var always take priority if u working on functions 

to throw an error: raise Value Error ..........koi syntax hota h 

raise ValueError("value less than 100 not allowed")
value error k trh exception error, type error etc krr sktee h humm

enumerate functions:
suppose list h humpe.....100,200,300,400,500 suppose humee position and list both chaieeee i and in that.....

for i,x in enumerate(list):
      print(i)....
      print(x).... jaisaa hme chahiee we cann


oops: so many func, so many var u dont even know purposeee
      hence to group together u create objects and classes....

      classes bnani h:

      class employee(): isi ke andrr bnaeee functions and variables....

      when u create function within class u need to include parameter self...when class var called attributes and functions called methods

      and then outside class u can do emp1=employee().....function me jb bhi methods me u call attributes to ese hi ni likhte usme we do self.var1 aisa kch krte h coz it should know class me se aara h
      or either self or either parameters daalk bnaooo....coz that is coming from real features.....

      self is used mainly to distinguish attributes and variables internal and extenal

      self dalte h hum to jb class ko call krte h to self to dalte ni to kse --> python bhaiji khud call krleta h classname.info(obj)


      ALL ABOUT CONSTRUCTORS:
      to create multiple objects.....

      def __init__(self,empname,empdept): --automatically calls constructor, no return value
          self.empname=empname
          self.empdept=empdept

      so mainly there are 2 types of attributes: class and instance attributes (subject to objects)

      aap value change krrskte ho and for a particular object...
      suppose company name for all objects krrskte ho

      how change class attributes ...
      employee.company_name="abc" isme employee class h so class ka ih change krlo not object
       but we dont prefer this wayyy

      always managed this using inside class:
      create func
      def change(self,new_company):
          employee.company_name=new_company

      it will change for all objects


      lets understand static methods, class methods and instance methods:

      jo alg alg objects ke lie alg perform krte h those are called instance methods

      static: there are junk methods...migrating no neeed for self as no object...
      emp1.addition(1,2).......ni chlegaaaa

      as 3 parameters die jaegee tooo definition me u can use @staticmethod

      class methods: to interact with class attributes....

      @classmethod....change values the same way
      def change(self,new_comp):
        self.comp=new_comp  as now self is pointing to the class not object
      
      self ki jagah u can use cls as well

      getters and setters:

      getter: get the value
      setter: set the value --> set instance attribute

      def show: employeename, dept and comname aisa krskte h....
      basic way update hogaa in objects....

      so now inside class create a function out of it...
      
      def changeinfo(self,name,dept): self.....se change krdoooo

      this is getter and setter 
      but to use in actual class....

      for getter: @property

      for setter: @info.setter():
                  same info and same name and then change....

      to use this: obj me just emp1.info --treates as attributes
                               emp1.info = ["priya","hr"] aisa krrskte h and then again return by getter this is the way
      
actual coding for the above learning::


class employee():

    company_name="Daffodils"

    def __init__(self, name, dept):
        self.emp_name=name
        self.emp_dept=dept

    @property
    def info(self):
        print(f"{self.emp_name} works in {self.emp_dept} in {self.company_name}")

    @info.setter
    def info(self,changes):
        newname=changes[0]
        newdept=changes[1]

        self.emp_name=newname
        self.emp_dept=newdept

        

    @classmethod
    def changecompanyname(cls,newname):
        cls.company_name=newname
        
    @staticmethod
    def add(x,y):
        print(x+y)
        


obj1=employee("Chirag","DE")
obj2=employee("XYX","AI")

obj1.info
obj2.info

print(obj1.company_name)
obj1.changecompanyname("Unthinkable")
print(obj1.company_name)

print(obj2.company_name)

obj1.add(2,3)

obj1.info=["chinti","android"]
obj1.info

inheritance in oops:  
types: single, multi level and multiple level

inherit mee we can just do --> class child(parent)

but u can have constructors as well....so it becomes a little hard
but if parent mee constructor assign krnaa ho....so take care of other parameters as well.....

in child constructor u can have constructor: parent argument and then self.name=argument dalnaa pdegaaaa
or even child me func bnake u can call by company.company_info(self) aisa krna hogaaa

super().company_info()..... references to parent but mess when multi level inheritance so use rather above approach

if bhott sareee arguments hojatee h too u do: parent vale ko ese daal skte ho: company.__init__(self,com_name)

multiple inheritance: child belonging to more than 1 parents....
2 parents h toohh.....super confuse hojataa h....hence just class ke argument me daldo and then 

simplyy just do parent1.__init__(self,----) and parent2.___init__(self,country) etcetcc

multilevel inheritance:
bht sare levels jb bnjateee h too u should consider by: class ke andr krrskte ho
if same name function hota in multilevel inheritance then....child valaa legaaa function takes priority...
low to up hierarchy jatii h

code for inheritance:

single inheritance:
class Father():

    def __init__(self, father_name):
        self.father_name = father_name

    def infoFather(self):
        print(f"Father name is {self.father_name}")


class Child(Father):

    def __init__(self, child_name, father_name):
        self.child_name = child_name
        Father.__init__(self, father_name)

    def infoChild(self):
        print(f"Child name is {self.child_name}")

    def allInfo(self):
        print(f"Child name is {self.child_name} and father name is {self.father_name}")


obj1 = Child("Chims", "Sat")

print(obj1.child_name)
print(obj1.father_name)

obj1.infoFather()
obj1.infoChild()
obj1.allInfo()

multiple inheritance:
class Father():

    def __init__(self, father_name):
        self.father_name = father_name

    def infoFather(self):
        print(f"Father name is {self.father_name}")


class Mother():

    def __init__(self, mother_name):
        self.mother_name = mother_name

    def infoMother(self):
        print(f"Mother name is {self.mother_name}")


class Child(Father, Mother):

    def __init__(self, child_name, father_name, mother_name):

        self.child_name = child_name

        Father.__init__(self, father_name)
        Mother.__init__(self, mother_name)

    def infoChild(self):
        print(f"Child name is {self.child_name}")

    def allInfo(self):
        print(f"Child name is {self.child_name}")
        print(f"Father name is {self.father_name}")
        print(f"Mother name is {self.mother_name}")


obj1 = Child("Chirag", "Satish", "Sunita")

obj1.infoChild()
obj1.infoFather()
obj1.infoMother()

obj1.allInfo()

multilevel:

class Grandfather():

    def __init__(self, grandfather_name):
        self.grandfather_name = grandfather_name

    def infoGrandfather(self):
        print(f"Grandfather name is {self.grandfather_name}")


class Father(Grandfather):

    def __init__(self, father_name, grandfather_name):

        self.father_name = father_name

        Grandfather.__init__(self, grandfather_name)

    def infoFather(self):
        print(f"Father name is {self.father_name}")


class Child(Father):

    def __init__(self, child_name, father_name, grandfather_name):

        self.child_name = child_name

        Father.__init__(self, father_name, grandfather_name)

    def infoChild(self):
        print(f"Child name is {self.child_name}")

    def allInfo(self):

        print(f"Child name is {self.child_name}")
        print(f"Father name is {self.father_name}")
        print(f"Grandfather name is {self.grandfather_name}")


obj1 = Child("Chirag", "Satish", "Ramesh")

obj1.infoChild()
obj1.infoFather()
obj1.infoGrandfather()

obj1.allInfo()

MULTITHREADING:
function 10 brr krna ho to sequence me kregaa...

multi threads lgaa skte ho
if u want to do all same things for diff tables....to bht time legaa...hence u need to have multithreading into itt

import time
import random
from concurrent.futures import ThreadPoolExecutor

without multithreading: hum use krre h loops normal time.sleep() and then print seconds

with ThreadPoolExecutor(max_workers=len(tables)) as executor:
     futures=executor.map(func,tableslist)

request modules:
api call leni ho and org data is sitting on third part application to get data....
usi me credentialis and sbb krta h 

import requests

res=requsts.get(link)
\and then u can have response.json() and then print this data so even write data in thisss

os module work with files...dbutils vgra use krtee h zyada
jse folder bnana ho, remove krna ho, fetch location,


*/