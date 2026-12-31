
/* module 1

sql: read,write,manage data in tabular form ki language h yeee
data bricks p jaoo account bnake workspace and create folder and import data
     and then you can run the schema and see your files in catalog

     data: online store --> customers, products, orders, returns, payments, order_items (one row per product)

     how dbrks organise data

     overall how files stored ---> catalog schema and levels: dbrks follow 3 
     catalog higher--> schema and then tables thats how level
     hence we do workspace.sql_course.orders etcc

     you can check catalogs and schema you are in ---> select current_catalog(), current_schema()....default hota h schema
     so u just do to be in particular catalog, and schema ---> use catalog (name), or use schema (name) orr both use catalogname.schemaname;

     now no 3 level namespace simple se bhi hojaegaa as now it will know schema

     to have list of catalogs ---> show catalogs;
     to show schema ---> show schemas in workspace;
     tables---> show tables in workspace.sql_course; or simply show tables as we have used use

     comments in sql: -- and multi line "/* *again slash

*/

/* module 2:

select and from --> select cols name and from after table
alias: select col as my_col esee bhi krr skte h hum

one unit_price sale price question simple

jo valid expression hota h so u can do select 1 , select 100*0.9 as fixed (colname) to it will work
select 'hello' as greetings etc without even from
for date you do DATE '26-12-15' as late_day 

distinct-->to have categories only new and unique: select distinct product_items from products; --it helps to get distinct rows only
no repetition only unique

order by--> order by (col) asc/desc
this can be multilevel: order by col1,col2 col2 tb kaam aega jb col1 tie krjaegaa.....string order me to null sbse chot hota h
if null last me krna h to order by col nulls last ....
to asc desc me apna logic krr skte h
nulls first bhi krrskte h

limit and offset.....offset bhi 

where is majorly used in filtering
and,or, ....for true and false filtering u can just do where is_active is true

and and or mee---> and we always used before or....agar aisa krdiaa where category='a' or category='b' and price<20 .....to yee price sirf b category me kaam aegaa orr kahii niii thats the main catch
hence always use before or
ya fir simplyy brackets me krrsktee ho app

between-- if in date se 1 june to 30 june ka data do....select * from orders where order_date between '2026-06-01' and .... (inclusive h yee)

if multiple or hota h to where country in ['uk',...] if countries dkhnii ho kse kse krni h

if product name contains garden to simply where name  like %garden% simplee eseee hi....

ilike...means ignore cases sb results dedegaa hmee isme..

how does query executeee in dbrks?: from and where and group by,having etc and then select and then orderby and limit
if u make col alias select col1 as a where a>30 but a>30 to phle pdhaa usne henaa so ni chlegaaa 

*/

/* module 3 : data types, casting and null

 common dtypes: String if text, int, bigint, decimal(10,2), boolean, date, timestamp, double as well 
 describe table <tablename> to see datatypes

 or select typeof(0), typeof() kch bhi...typeof(19,99D) will be considered double
 '' isme date daaloge to date ni string smjhega and simple DATE likhdo phle
 typeof(timestamp '2026-12-15 09:15:31')

 decimal vs double....
 decimal me 0.1+0.2 hmesha 0.3 hoga....and decimal pura approximate dega

 to cnvert from one datatype to another ---> cast(0.1 as double)
 to cast without any production error ---> try_cast()

 cast vs try_cast.. select cast('42' as int) or cast('2026-12-15' as date)
 try_cast returns null rather than error...for things that cant be cast
 these are called ansi mode....try_divide(10,0) gives null

 null and 3 valued logic...
 one thing remember comparison with null is neither true nor false, it always give null
 even if u compare <> 'gold', ='gold', or = NULL ....it wont give ans like this so simply you do loyalty_tier IS NULL 
 even u apply any othe condition to us row ko discard krdega and consider b ni kregaaa

 null functions:
 to change value if null comes ---> coalesce :takes 2 or more value and returns first non_null value
 returning null if some value ---> nullif: if 2 things are equal ...then returns null
  
 nulls in sorting: asc me aate h so u can do nulls last, nulls first
 nulls in counting: count(*) gives you whole all even if null....but if col wise jaega or usme null hui count(cola) to null ni ginegaa

*/

/* module 4: basic functions

strings: upper,lower,inticap,length,trim,parts of string,split,merging of multiple cols 3 ways, replace one, all, extract
numbers: round, whole, positive,floor, ceil, remainder
date: get year,month,date,
      get starting month,week,day from date
      format date in other way
      to go date aage piche
      days diff
      month difference
      date changing if string correct format or other way
case 3 ways conditions
format date to weekday

to change in upppercase, lowercase, captial start ---> upper(), lower(), initcap(), 
to get length and trimming strings ---> trim(), length(first_name), 
to get parts of string ---> substring(text,start,chars u want to pick)

to split a string from a particular breakpoint ---> split(email,'@') now it gives array

to merge multiple cols ---> concat(a,' b ',c) --> if one null all null
to merge without space issue or null problem---> concat_ws(', ',firstname,city) --> skips null
another way ---> or simple firstname || ' ' || lastname as full_name --> gives null when only one null 

replace and regular expressions:
to replace character in string ---> replace(col,'/','-')---> more useful in dates

to remove all non alpha chars ---> regexp_replace(col,'[^A-Za-z]','')
to get domain in email ---> regexp_extract(email,'@(.+)',1)
 
FUNCTIONS FOR NUMBERS:
 to round to 2 decimal places---> round(10,2)....rounds to d decimal places....
 to round the whole ---> round(x) to whole
 to get positive value,floorvalue, ceil value, remainder ---> abs(), floor(), ceil() etc  and even unit_price%10

FUNCTIONS FOR DATE AND TIME: 

to get year,month and day from date: year(order_date),month(), extract(day from order_date)
to get starting month,week,day ---> date_trunc('month',order_date) something like this for starting month
to format date in other way --->date_format(order_date, 'EEEE D MM YYYY')
to go 10-15 days aage or piche ---> date_add(order_date,30)

TO CHECK DAYS DIFF: datediff(DATE '2026-06-30', order_date) as days to end
TO CHECK MONTHS DIFF: months_between (date,order_date) as months_to_end
to get todays date: current_date()
to check no of days in between---> datediff(end,start)
to cehck no of months in between ---> months_between(end,start)

date changing if string in correct format ---> cast(col as DATE) if available suitable format else....
date changing if no fixed format also string ---> or else to_date(signup_date,'dd/mm/yyyy') as converted
so dono logic lgadoo and then coalesce kdoo in both cols thats itt
to_date null ni detaa so u have to use try_to_date

case, when and if when...then ..else '' as col_name
other way--> case value when ....
if we have single condition then we use simple if --> 

if(is_active,'on sale','withdrawn') as availability
 
value vala eg: case lower(country )
                when 'uk' then...

show functions like 'date*'
describe function date_trunc 

to get weekday: date_format(date,'EEEE') FOR FULL OR SIMPLY EEE
*/

/* module 5: aggregations

count(*) vs count(col) vs count(distinct col)
sum,avg,min,max
group by, group by all, having
aggregation counting condition
median and percentile
approx_count_distinct()
aggregation on text
pivot and unpivot

mainly on summarise data this is used

to count overallll---> count(*) even null, count(col) gives not null, count (distinct col) 
for sum,avg,min,max --> sum(), avg(), min(), max()

to get aggregate per group ---> group by: aggregation instead of entire table we want to do on groups....then we use group by
          multiple cols ke basis p b krrskte h ki phle ek col me divide hoga and then uske baad or cols me further divide hoga group by -,-,- etcc....
          
          but here when u apply group by even if cases are diff to dikkt aaskti h hence u need to clean the data.....so simple u can do lower(tag) so that group by and col dono apna ese horee ho

          note : any other col cant come in this group by if u are not grouping on that col
          vo chahiee to vo window func se hogaa not by thiss

shorthand to not write every part: select ----- krdo group by all --> groups by every col that is not aggregate

condition in aggregated  in group by: having lgalooo aggregated
where and having can be used as well 

aggregation counting based on condition: 

count(*) or count_if(lower(status)='') or count(*) filter (where channel='') or sum(case when then end syntax)

if aggregation based on one condition to lgalo where else normal uprrvala logic bhi lgaaskte ho

Task: For each year of order_date, as order_year, show the number of orders as orders, the cancelled ones (any case) with count_if as cancelled, the 'app' orders with sum(CASE ...) as app_orders, and the 'web' orders with FILTER as web_orders.
-- Your code here
select year(order_date) as order_year,count(*) as orders, count_if(lower(status)='cancelled') as cancelled, sum(case when channel='app' then 1 else 0 end) as app_orders, count(*) filter (where channel='web') as web_orders from orders group by year(order_date);

APPROXIMATE AND STATISTICAL AGGREGATES:

to get middle value and percentile --> median, percentile(x,0.9)

select median(amount), percentile(amount,0.9) to get 90percentile

to get approximate value not exact....to get count of customers u can do count(distinct col) but this is costly so u do.....we just need rough value so approx_count_distinct(col)

aggregations on text:

to combine the values collect_list, collect_set (no duplicates)
collect_list(order_id) etc krr skte h.... u will get arrays for itt

PIVOT AND UNPIVOT:
to convert row to col and col to row.... one row per year something like that year,channel,orders ka data h noww u have year, web, app etc
to convert one col to other row....multiple col ko row me krna hoo
     
eg to get app and web counts --> select krke pivot(count(*) for channel in ('web','app'))
-- Your code here
select * from(
select year(order_date), channel from orders) pivot(count(*) for channel in ('web','app'))

to unpivot ---> unpivot (orders for channel in (Web,App) --if aliasing ki ho)
*/

/* module 6

joins: left,right,inner, full outer, cross join, self join
adding multiple table and multiple columns
left semi join, left anti join
handling duplicates, handling nulls both side, filters where vs and
broadcast join

joining multiple tables:

why do we need to join: taki data brr brr duplicate na rkhnaa pde hence we do normalisation and joins se connect krtee h

join data that is linked and available on both sides ---> inner join:: select * from customers c inner join orders as o on c.customer_id=o.customer_id etc --> no matter how u join as it is inner join so order doesnt matter

joining data all from left and joining from right thats it....left data is null --> left join 

reverse of above: right join

combination of left and right bothhh ---> full outer join 

cross join:: every row from left matches with every row to right table... total rows we get is 6 
             practical use case: to generate dates for this 
             u dont have to specify on

self join: eg managercustomer or referred by....
           use simple join

JOINING MULTIPLE TABLES AND MULTIPLE COLUMNS

select * from p inner join products as p on vali condiiton inner join order_items as p on ..... ese ese conditions bnaa skte ho app bhaijii

multiple cols: case hoskta h jo foregin key h vo dusri table me primary key naa ho balkii composite primary key ho so u need to include all of them
               so have order_id + line no eg.... 2 foreign key h to dono ko link krr with o.order_id=r.order_id and o.line_no=r.line_no something like thattt
 
shortcut to do joins if both matching cols are same.....
c.cust=o.cust aisa h to simple join order p using customer_id

left semi join: left part rkhega and tells which have atleast one part on right....each row given only one time
                no cols provided from right side....
                only left side...

                left semi join

left anti join: getting only rows form left jo ki nii h connected to right
                left anti join....

right semi and right anti jaisaa kch ni hotaaa

important points to be careful in this:

1) handling duplicates: if both table has 1016 as id and duplicates h dono me to sari rows dedegaa vo 
                        joining col tbhi dkhnaa ifff vo unique ho else use multiple cols

2) handling nulls: by default dont match null so null kch ni krtee h 
                   if we specifically want ki left side b null h and riht side b null h to just do on a.cust<=>b.cust

3) using filter in on vs where.....if joining on customerid and o.status='cancelled' --> to ye join se phlee kregaa and ko 
                   if u hve used where status='' to vo join k bdd chltaaa.....
                   so first one me we might get nulls second one mee acche se clear value ati h
                   majorly when filter is on right side 

broadcast join : spark to use strategy to join...if one is small.
                 small copy ko bhjdo than using broadcast join

                 to check join just before query write explain

                 to make broadcast join u do select /*+ BROADCAST(p) close that start -- * from ----- aage likhskte hoo

Try it. List the customers who have at least one cancelled order, each customer once.
-- Your code here
select * from customers c left semi join orders o on c.customer_id=o.customer_id and o.status='cancelled' order by c.customer_id;
*/

/* module 7:

scalar query, aggregate in subquery
join ka alternative---> in,not in, exists, not exists --> handle duplicates and one table only
not in trap and solutions
join se difference
subqueries in from and complexity solutions (cte)
set operations

subqueries, ctes and set operations

scalar query: any query that returns single value (single col,single row etc)

it can be used as subquery
-- Your code here
use workspace.sql_course;

select * from products where unit_price>avg(unit_price); this will be error
so u just use::: inside a queryyy
so this nested can be work in where and select statement as well 

in,not in, exists and not exists:

if we want to see customer_id jo ek table me h vo dusri table me h ya ani so instead of using join we can do:::

simple select * from customers where customer_id in (select cust_id from orders) aisaa kch
in me beshakh chahe duplicates ajaee it will still workk

exists is used for more complex subqueries: where exists 9select 1 from orders o where c.customerid=o.customerid

similar to this we can also check if no order items: not in

notIN trap: jb bhi null hojata h  to no row return krta h
solution: subquery me hi daldo where customer_id is not null
          another way would be ki use not exists

join se diff: 2nd table join me aaskti h isme ni, join me duplicate ka dikkt h if 1 to many ho vrna ni h duplicate, large subqery perfo fast in joins and exists
              not in fails on null

subquery in from clause :
jse ek group by bnayaa.....uskee andrr see ek orr group by krna hoo to kse krogeee

for eg: 

but these if we have to get data from a table subqueries bht complex hoskti h so we can make CTEs for that

CTE:
with c as (select lgalo ese) and then you can do simplee select from there

set operations ---- combining results from multiple tabels horizontally...
to combine and duplicates ---> union all
to have no duplicates ---> union
to find common ---> intersect
to have left data....---> except/ minus in databricks

cols must be same tbhi chl paegaaa apkaa kaam...otherwise nott

*/

/* module 8: window functions:

why window functions,
count(*), row_number, rank, dense_rank
dividing into tiles
lead and lag, first_value, last_value
running total and moving average
qualify

count(*), row_number(), rank(), dense_rank(),n_tile(4),lag(col),lead(col),first_value(col),last_val(col),sum(col),avg(col),qualify 

helps in computing rows without collapsing them..
why window function: group by me we cant select other cols, jb populate krni ho
                     even with aggregation we want to work on each separate....even with aggregation

                     partitioning strategy hoti h if by col or table only

-> select part me hota h count(*) over (partition by customer_id) as customer_orders etc
-> to have entire table...count(*) over()
-> row_number() order is important to aap normal ordering krr skte ho....over() ese bhi kroge too whole table p aegaa

ab row_number ka kaam ata kahaa h jb ese second highest , 3rd highest, 7th lowest aisa number chahie to kse kreogeeee
row_number() over (order by orders desc) if we want without partition

to same value ko alg alg row deta h ....deterministic krna ho to order by 2 col orr krlia kroo

rank() over(order by ----) ----> ye tie p same dega...and then next value +1 krkee jatiii h
dense_rank over() --> isme next rank hogii jo next actual hogi series mee 

to divide into tiles specific ones groups me dalna ho equal 4 groups
select *,ntile(4) over(order by unit_price desc) from products

lead and lag....suppose hme gaps dkhna ho kitna days kaa rkhraaa h date diff ni krrskte h....so we need to bring prev row into that row and then can calculate diff
 
lag(order_date) over (partition by customer_id order by order_date) as prevorder esee hi lead krskte h

first_value and last_value from group....running hote h yeee working so might take time...
to lastvalue me pura aage kaa ni dkh paegaaa ......solution first_value(order_date) over(desc mee krdenaa) sortedd hojaegaa

main sol: -- Your code here
select customer_id,order_date, first_value(order_date) over(partition by customer_id order by order_date) as first_order, last_value(order_date) over(partition by customer_id order by order_date rows between unbounded preceding and unbounded following) as last_order from orders where customer_id in (2,4);

running total and moving averages 3 days:

sum(amount) over (order by pay_month rows between unbounded preceding and current row)
avg(amount) over(---------------------between 2 preceding and current row)

qualify : when only we want only latest record or deduplicate hotee hue aae.....sb row number lgakee......after from lgaloo qualify row_number(----)=1

Try it. Show the 2 most expensive products in each category, with the category cleaned with initcap(trim(category)) as category. Leave out the product with no category.

SELECT
    product_name,
    INITCAP(TRIM(category)) AS category,
    unit_price
FROM products
WHERE category IS NOT NULL
QUALIFY ROW_NUMBER() OVER (
    PARTITION BY INITCAP(TRIM(category))
    ORDER BY unit_price DESC
) <= 2
ORDER BY category;

*/

/* module 9: create and change tables

creating schema, table, ctas, 
replace and if not exists
insert normal, insert from other table, insert by overwriting
update, delete, deleting whole, alter table
drop whole table, show it in dropped and revert back
adding constraints, pkey, foregin key, checks and not null col 
managed vs external tables
views, temporary views
sql functions

normal schema creation create schema if not exists workspace.sql_course

create table -- (name, dtype,constraint)
to have idempotency : create or replace table ya fir create table if not exists

ctas --> to create table out of new table: create table new as select.....aage vala logic 
     create or repalce table as / ya fir not exist same logic

insert--> insert into name values ()
          or ctas ki trh krna h to insert into table_name select * from products etc....
          if u insert again so insert duplicate allow krdtaaa h

          insert overwrite tablename select * ---- ab jo b hoga sb overwrite hojaegaaaa
 
update: update tablename set category='' where (condition)

shortcut to get all values with select -->  table products;

delete from (tableame) where --- condition

delte fully: delete from tablename or truncate table tablename

alter table: alter table --name-- add column --name-- --dtype--
             to rename set properties::: alter table  alter table --name-- set tblproperties ('delta.columnMapping.mode'='name')

             then alter table --name-- rename column --nae-- to --newname--
             alter table ------ alter column rating commen ' '

dropping table: drop table --name--
show tables dropped in -schemaname--
undrop table --name--;

CONSTRAINTS: RULE FOR A TABLE

some are enforced and some are informational --info islie coz enfore krna is costlier bht zyadaaa
alter table --name-- add constraint --yourownname-- check(rating between 1 and 5)

pkey and fkey is informational
to have column not null and make it pkey
alter table --name-- alter column --name-- set not null

alter table --samename-- add constraint kp_pk primary key (product_id)

alter table --name-- add constraint pk_fk foreign key (product_id) references kitchen_products;

these all are informational but catalog me infor liki hotii h so u have that into it...


MANAGED AND EXTERNAL TABLES:

to get extended insights: describe table extended --name--
type--managed when drop then data also del as unity catalog decide where data goes...but when external underline data in files are not deleted only table entry del as external points file in location where you manage.....

views and temporary views:
create or replace view --name-- as select-----

diff is jb count(*) krte ho to query store krtaa h bss ye actual data store ni krta...and then drop krdega main table to view b ni chal paegaa

temporary view b same hi h--> create or replace temporary view --name-- as select ---
unity catalog me ni hogaa yee storee but u can query it....only when this session is running 
only as temporary basis....

show views in sql_course;


normal sql function

create or replace function --name--(category string)
returns string
comment ' '
return initcap(trim(category))

and then u can call in next way
it is also stored in unity catalog....global registered function bnjataa h yeee

*/

/* module 10:

how to merge data with 2 tables -- upsert command but remove duplicates first
deleting when new data is updated already and u have to delete previous records
getting history for a table
time travelling to previous version using version and timestamp
restoring previous table 
describing detailing of table

merging data and table history....
insert and update, previous versions,

merge into as an upsert ki duplicates naa are hoo

merge source into target on a particular col

command: merge into --target-- as t using --source-- as s on t.productid=s.productid 
when matched and t.unit_price!=s.unit_price then update set t.unit_price=s.unit_price
when not matched then insert *

careful: when updating id unique honi chahie duplicates htaaya kro and only then use merge

when not matched: mainly used in deletion
when matched htado and only when not matched by source then delete

this one should check only when full snapshots....and only when delete jb source me complete data aara ho


previous versions dkhte ho to ---> describe history: jo b table databricks me bnate h vo delta table ki form me store hoti h
                  so version of table is created
                  whatever operation u do, new version created and then latest deta h
                  u can do checkk previous

command: describe history --tablename--

time travel: select * from table version as of 0/2/1 etc -- where aae ya ni seedha tbale ke bdd hi lgna chahiee
           or  select ------ timestamp as of ' '

restore: restore --tablename-- version as of 3
         history if for 7 days and then this is also stored in log

describe detail --name--...(format btata h delta,id,ame,description)
 
*/

/* module 11: loading files: 

what are volumes and creation with comment and adding data
listing contents in volume
adding data to volume by ui
creating table for volume data or simply reading from those tables (link,format,header) sql query
schema mismatch check and change in tables
reading json data from volume by sql query
what if table is already created and u have to enter data into that?--> idempotent load


volume kya hoti h: folder/directory like cloud storage account ko point krra ho....jse events,json etc 
unity catalog objects h used to store,org,govern non tabular data csv,json,parquet etc or ml models directly within cloud object storage

ui me b new bnaaskte ho
sql command: create volume if not exists raw comment ' ';

to see in raw....list 'path'

to create table directly from file....upload krrskte h using ui as well

select * from read_files ('--link', format=> 'csv',header=>true); 

or to check which dtype it will use....describe query ---above one----

if change dtype:: another parameter: schemaHints=> 'unit_price decimal(10,2)'

to read json files:: format me json bs no header no schemahints etcc

now creating tables::

create table --name-- as above query bs select * except (_rescued_data)

case when we already have table and we just have to insert and put then how:: you think ki insert into lgadeta hu abhi khali h but agar brr brr lgaegaa to same duplicate data aata rhegaa but we want new files to track changes

copy into --name-- from (select try_cast lgake columnss etc from path fileformat=csv format_options('header'='true'))

to convert into right datatype
'inferSchema'='true' aisa b krrskte h
or u ccan  handle try_cast


*/

/* module 12: working with json, arrays and structs

we know json format creates table then how to have text type per row
reading json text data,casting, nested check, array
now converting that text table into structs (objects) (typed fields)
creating table out of that struct with one col per field
working with arrays: size, elements indexing and checking element, 
exploding into rows and even getting null items
what is variant, how to store and access and change datatype, grouping by me dtype change
loading events file into table (already struct)


if we want ki table bne json data ki but json me zruri ni ki hmesha sahi chlega we want to store it as text....
so just use format=>'text'

create or replace table events_json as
select value as raw_json from read_files('/Volumes/workspace/sql_course/raw/events/events.json', format=>'text')

working on json...
select raw_json, raw_json:event_id as id

to cast it as well: rawjson: event_id::int aisa kch
for json inside json and we need nested data

raw_json:device.os

multiple cols more: raw_json:items[0].product_id aisaa kchhh

-- Your code here
select raw_json:event_id, raw_json:event_type, raw_json:customer_id::int,raw_json:device.os, raw_json:items[0].product_id as first_product from events_json where raw_json:event_id in('e0001','e0002','e0028','e0113');


CONCEPTS OF JSON AND STRUCTS: from_json(text,schema)--> here objects become structs and list become array ...u can get schema by schema_of_json(column)

schema_of_json(raw_data) aisaa kch hotaa h....
struct similar to json that has key value pair... 

if in json one key has aonther json of key value u call it struct and when ese multiple structs hote h then it is called array

to convert json into struct type for more structured format:::
select from_json(raw_json,schema provided)
 
from table where ....

SELECT schema_of_json(raw_json) AS suggested_schema
FROM events_json
WHERE raw_json:event_id = 'e0002';

CREATE OR REPLACE TABLE events_parsed AS
SELECT e.*
FROM (SELECT from_json(raw_json,
                       'event_id STRING, customer_id INT, event_type STRING, event_time TIMESTAMP, device STRUCT<type: STRING, os: STRING>, items ARRAY<STRUCT<product_id: INT, qty: INT>>') AS e
      FROM events_json);


earlier it was string now it is coming into object now...

advantage of this: if u have it in cte and thn in select u have select e.* from parsed to it comes into table...... (e.*) bnadeta h to u can also do e.device.*
                   so create as well create or replace table name as select e.* from (from_json vvali query)

working on arrays and explode:

select items,size(items),items[0] ya fir try_element_at(item,1)
array_contains(items.product_id,17)

explode: for each el of aray u want to use it in 1 only so u select event_id, explode(items) as items....if 0 size hgaa to not output

-- Your code here
select event_id,explode_outer(items) from events_parsed where event_id in('e0001','e0002','e0028','e0113');

to use that u can do explode_outer


3 ways to store json::
json text using : , .
struct and array: completely structure, schema is fixed 
variant: stores binary data, dynamic schema, schema on read flexibility 
         you can do parse_json(raw_json) simplyyy
         it is dynamic, can change any time
         parse_json(raw_json):device.os::string
         we are using it because raw_json se behtrr read krr pata h yee as it stores json in binary form 

eg query: SELECT raw_json:event_id AS event_id,
       typeof(parse_json(raw_json)) AS type,
       parse_json(raw_json):device.os::STRING AS os,
       parse_json(raw_json):items[0].qty::INT AS first_qty
FROM events_json
WHERE raw_json:event_id IN ('e0001', 'e0113')
ORDER BY event_id;

select parse_json(raw_json):device.os::string,count(*) from events_json group by parse_json(raw_json):device.os::string;
 

load event file into table  
 
 variants can change row by row, structs be at sam
*/

/* extra learnings

grouping sets/rollup/cube: multiple aggregation in single query me kaam aate h
                           
grouping sets: SELECT
    city,
    DATE_TRUNC('month', order_date) AS month,
    SUM(amount) AS total_sales
FROM orders
GROUP BY GROUPING SETS (
    (city),
    (DATE_TRUNC('month', order_date)),
    (city, DATE_TRUNC('month', order_date)),
    ()
);

SELECT
    city,
    DATE_TRUNC('month', order_date) AS month,
    SUM(amount) AS total_sales
FROM orders
GROUP BY ROLLUP (
    city,
    DATE_TRUNC('month', order_date)
);

SELECT
    city,
    DATE_TRUNC('month', order_date) AS month,
    SUM(amount) AS total_sales
FROM orders
GROUP BY CUBE (
    city,
    DATE_TRUNC('month', order_date)
);

correlated subqueries: subquery jo outer query ke row ke basis p depend krta h

range in window functions: range between unbounded preceding and current row, range between 2 preceding and current row, range between current row and unbounded following
                           yee sb naa values p lgte h order by ki
  
to create index: create index idx_customer_id on orders(customer_id) using btree; aisa krrskte h hum

///////////////////////////////////////////////////
more date and timestamp fnctions:

understand differnce between date, time, timestamp amd timestamp with timezone

selecting right now time and timestamp --> current_date, current_timestamp....df me bss()
extracting date and time components --> to extract year, month, day, hour, minute, second --> extract(hour from tz)....and in pyspark hour('dt')...bss in day u do dayofmonth('dt')
timestamp difference: unix_timestamp('timestamp') : returns in seconds so u can calculate workign hours with this in sql extract(epoch from (logout-login))/3600
converting string to date/timestamp: to_date(order_date,'yyyy-MM-dd') or to_timestamp(order_date,'yyyy-MM-dd HH:mm:ss') etc
to convert date to string: date_format(order_date,'yyyy-MM-dd') or date_format(order_date,'yyyy-MM-dd HH:mm:ss') etc
beginning of month/year: date_trunc('month',order_date) or date_trunc('year',order_date) and in pyspar k date_trunc('month','dt') or date_trunc('year','dt')

some good questions to practice:

q1-> customers who placed order on consecutive days

sql WITH cte AS (
    SELECT
        customer_id,
        order_date,
        LAG(order_date) OVER (
            PARTITION BY customer_id
            ORDER BY order_date
        ) AS previous_date
    FROM orders
)
SELECT *
FROM cte
WHERE order_date - previous_date = 1;

pyspark from pyspark.sql.window import Window

w = Window.partitionBy("customer_id").orderBy("order_date")

df = df.withColumn(
    "previous_date",
    lag("order_date").over(w)
).filter(
    datediff("order_date", "previous_date") == 1
)

q2--> find average delivery time in days if order date and delivery date is given

sql: SELECT
    AVG(delivery_date - order_date) AS avg_delivery_days
FROM orders;

pypsark: df.select(
    avg(
        datediff("delivery_date", "order_date")
    ).alias("avg_delivery_days")
).show()

q3 --> employees who worked more than 9 hours....

pyspark: df.withColumn(
    "working_hours",
    (unix_timestamp("logout_time") -
     unix_timestamp("login_time")) / 3600
).filter(
    col("working_hours") > 9
)

sql: SELECT *
FROM attendance
WHERE EXTRACT(
    EPOCH FROM (logout_time - login_time)
) / 3600 > 9;

q4 --> find users who were active for 7 consecutive days...this is classic gaps and islands problem...given 

sql: WITH daily AS (
    SELECT DISTINCT user_id, event_date
    FROM events
),
numbered AS (
    SELECT *,
        ROW_NUMBER() OVER (
            PARTITION BY user_id
            ORDER BY event_date
        ) AS rn
    FROM daily
),
grouped AS (
    SELECT *,
        event_date - rn::int AS grp
    FROM numbered
)
SELECT user_id
FROM grouped
GROUP BY user_id, grp
HAVING COUNT(*) >= 7;

pyspark:
w = Window.partitionBy("user_id").orderBy("event_date")

result = (
    df.select("user_id", "event_date")
      .distinct()
      .withColumn("rn", row_number().over(w))
      .withColumn(
          "grp",
          date_sub("event_date", col("rn"))
      )
      .groupBy("user_id", "grp")
      .agg(count("*").alias("days"))
      .filter(col("days") >= 7)
)

q5--> find orders placed bw business hours 9am to 6pm....

sql: SELECT *
FROM orders
WHERE EXTRACT(HOUR FROM order_timestamp) >= 9
  AND EXTRACT(HOUR FROM order_timestamp) < 18;

pyspark : df.filter(
    (hour("order_timestamp") >= 9) &
    (hour("order_timestamp") < 18)
)

problem 6 : find month over month/wow/yoy revenue growth col is date and revenue....

%sql
WITH a AS (
    SELECT
        DATE_TRUNC('MONTH', sale_date) AS mon,
        SUM(revenue) AS sum1
    FROM sales
    GROUP BY ALL
),

b AS (
    SELECT
        mon,
        sum1,
        LAG(sum1) OVER (ORDER BY mon) AS prev
    FROM a
)

SELECT
    mon,
    sum1,
    prev,
    ROUND(
        ((sum1 - prev) * 100.0) / NULLIF(prev, 0),
        2
    ) AS mom_growth
FROM b
ORDER BY mon;

same code in pyspark 

from pyspark.sql.functions import *
from pyspark.sql.window import Window

w = Window.orderBy("month")

result = (
    sales_df
    .groupBy(date_trunc('month', col('sale_date')).alias('month'))
    .agg(sum('revenue').alias('sum'))
    .withColumn('prev_sum', lag('sum').over(w))
    .withColumn(
        'mom',
        round(
            (col('sum') - col('prev_sum')) * 100.0 /
            nullif(col('prev_sum'), lit(0)),
            2
        )
    )
)

display(result)

q7: no of orders placed in 30 days for each customer

SELECT
    customer_id,
    COUNT(*) AS order_count
FROM orders
WHERE order_date >= CURRENT_DATE - INTERVAL '30 days'
GROUP BY customer_id;

df.filter(
    col("order_date") >= date_sub(current_date(), 30)
).groupBy(
    "customer_id"
).agg(
    count("*").alias("order_count")
)
*/