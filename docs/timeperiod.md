# Time Period

_documenting the concepts, features related to Time Periods_

## Brainstorm

* some time periods are standard
    * DAY
    * WEEK
    * MONTH
    * etf
* some time periods are custom to the application
    * WINTER
    * OFFSEASON
    * FISCALYEAR
* some time periods have named instances
    * MONTH has 12 named time periods in a YEAR
        * "january"
        * "october"
        * etc
* some time periods (or maybe all?) have named indexes
    * "13th day of the month"
    * would need to figure this out a little more
        * "4th day of WEEK"
        * "17th day of MONTH"
        * "210th day of YEAR"
* should be time zone aware
* parent/child relationship exists in some form
    * MONTH has a parent of YEAR
    * HOUR has a parent of DAY
    * some time periods may have multiple parents
        * or some sort of hierarchy
        * these relationships should probably be defined by the catalog
            * may be standard or app specific
* catalog
    * need some sort of collection of time period definitions
* use cases
    * metrics
        * "show me the number of reservations for each MONTH in a specified YEAR"

### Terminology

_not sure if these are correct yet_

* `time period`
* `time period definition`
* `time period instance`
* `time period catalog`

### Creating Time Period Instances

* would like to specify time period in a variety of ways
    * week containing march 17th
    * march 17th, 2025
        * would default to DAY; would need regex for this
    * march, 2025
        * would default to MONTH; would need regex for this

