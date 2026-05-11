import {
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

const teamTableRows: string[][] = [
  ["Southeast", "$62,610.50", "$968,637.96", "130,033", "14"],
  ["East 1", "$23,469.00", "$618,914.40", "47,696", "8"],
  ["Inside Sales - AM", "$16,623.25", "$325,058.16", "50,589", "31"],
  ["West 1", "$6,960.50", "$150,264.00", "13,921", "4"],
  ["East 2", "$6,959.50", "$146,488.08", "14,753", "6"],
  ["Inside Sales West", "$6,036.75", "$96,866.52", "14,319", "9"],
  ["West", "$5,880.50", "$111,929.40", "11,761", "2"],
  ["Central - AM", "$4,785.00", "$138,259.56", "13,268", "6"],
  ["Inside Sales East", "$4,319.50", "$85,370.40", "8,924", "11"],
  ["East", "$2,062.00", "$75,616.68", "5,711", "5"],
  ["Central - NL", "$0.00", "$31,468.20", "2,835", "4"],
];

const closerTableRows: string[][] = [
  ["Kevin Weber", "Southeast", "$35,156.00", "$495,699.60", "70,312", "1"],
  ["Adam Harris", "Southeast", "$18,650.00", "$252,261.72", "37,300", "3"],
  ["Angela Keebler", "East 1", "$12,035.00", "$374,472.00", "24,070", "2"],
  ["Nathan Knisely", "East 1", "$11,273.00", "$238,646.40", "23,304", "5"],
  ["Tabatha Saldivar", "West", "$5,880.50", "$111,929.40", "11,761", "2"],
  ["Rick Marquardt", "IS - AM", "$5,867.00", "$121,009.68", "13,079", "7"],
  ["Kristin Teale", "West 1", "$5,852.00", "$122,892.00", "11,704", "1"],
  ["Calina Holder", "Southeast", "$5,686.00", "$140,828.40", "12,850", "7"],
  ["Dalton Kelly", "IS - AM", "$4,733.00", "$81,314.88", "13,114", "9"],
  ["Brendon Chrisney", "IS - AM", "$4,563.75", "$76,206.00", "13,957", "8"],
  ["Dustin Dorris", "East 2", "$4,246.00", "$91,713.60", "8,492", "1"],
  ["Brent Bouck", "Central AM", "$3,828.00", "$73,892.16", "8,127", "2"],
  ["JJ Hyde", "IS West", "$3,368.00", "$77,396.64", "6,736", "1"],
  ["Chris Baiocco", "Southeast", "$3,118.50", "$54,492.00", "7,933", "2"],
  ["Beaumon Day", "IS East", "$3,106.00", "$50,402.40", "6,212", "4"],
  ["Katie Bernstein", "East 2", "$2,713.50", "$47,488.08", "5,755", "3"],
  ["Connor Patterson", "East", "$2,062.00", "$43,188.72", "4,124", "2"],
  ["Dallin Knudson", "IS West", "$1,300.00", "$4,765.20", "2,600", "2"],
  ["Miles Nollman", "IS West", "$1,133.25", "$7,692.48", "4,497", "3"],
  ["Tanner Liddle", "IS - AM", "$1,046.00", "$0.00", "4,184", "1"],
  ["Alicia Landry", "Central AM", "$957.00", "$22,968.00", "1,914", "1"],
  ["George Shafer", "West 1", "$652.00", "$16,416.00", "1,304", "2"],
  ["Tyrus Strange", "IS East", "$474.50", "$17,082.00", "949", "3"],
  ["David O'Neil", "West 1", "$456.50", "$10,956.00", "913", "1"],
  ["James Allen", "IS East", "$455.50", "$12,090.00", "911", "1"],
  ["Bryce Wells", "IS East", "$283.50", "$5,040.00", "798", "2"],
  ["Nathan Humphries", "IS - AM", "$242.00", "$5,073.60", "892", "2"],
  ["Jeffrey Child", "IS West", "$198.00", "$5,662.20", "411", "2"],
  ["Wesley Eldredge", "IS - AM", "$171.50", "$6,372.00", "343", "2"],
  ["Peter Quintiliani", "East 1", "$161.00", "$5,796.00", "322", "1"],
  ["Justin Finch", "IS West", "$37.50", "$1,350.00", "75", "1"],
  ["Jun Mutaguchi", "IS East", "$0.00", "$756.00", "54", "1"],
  ["Trevor Delaney", "East", "$0.00", "$32,427.96", "1,587", "3"],
  ["Benjamin Coussens", "Central NL", "$0.00", "$14,051.52", "1,360", "2"],
  ["Rustin Fairbanks", "IS - AM", "$0.00", "$35,082.00", "5,020", "2"],
  ["Emily Graham", "Central AM", "$0.00", "$41,399.40", "3,227", "3"],
  ["Nick Steinberg", "East 2", "$0.00", "$7,286.40", "506", "2"],
  ["Dan LaPila", "Southeast", "$0.00", "$25,356.24", "1,638", "1"],
  ["Bryce Kellerman", "Central NL", "$0.00", "$17,416.68", "1,475", "2"],
];

export default function SpiffSummary() {
  return (
    <Stack gap={24}>
      <Stack gap={4}>
        <H1>ELI + Spiff Summary</H1>
        <Text tone="secondary" size="small">
          Master list — 100 deals across Feb, Mar, Apr 2026
        </Text>
      </Stack>

      <Grid columns={4} gap={16}>
        <Stat value="$139,707" label="Total Spiff Amount" tone="accent" />
        <Stat value="$2.75M" label="Total New ACV" />
        <Stat value="313,810" label="Total Units" />
        <Stat value="100" label="Total Deals" />
      </Grid>

      <Divider />

      <H2>Spiff Amount by Team</H2>
      <H3>Top 5 Teams</H3>
      <Grid columns={5} gap={12}>
        <Stat value="$62,611" label="Southeast" tone="accent" />
        <Stat value="$23,469" label="East 1" />
        <Stat value="$16,623" label="Inside Sales - AM" />
        <Stat value="$6,961" label="West 1" />
        <Stat value="$6,960" label="East 2" />
      </Grid>

      <Table
        headers={["Team", "Spiff Amount", "New ACV", "Units", "Deals"]}
        rows={teamTableRows}
        columnAlign={["left", "right", "right", "right", "right"]}
      />

      <Divider />

      <H2>Spiff Amount by Closer</H2>
      <Table
        headers={["Closer", "Team", "Spiff Amount", "New ACV", "Units", "Deals"]}
        rows={closerTableRows}
        columnAlign={["left", "left", "right", "right", "right", "right"]}
      />
    </Stack>
  );
}
