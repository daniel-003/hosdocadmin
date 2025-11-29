import {
  Box, Typography, Grid, Card, CardContent, Avatar, List, ListItem,
  ListItemAvatar, ListItemText, Button, Paper
} from '@mui/material';

import {
  Dashboard as DashboardIcon,   // ← FIXED (renamed icon)
  People, CalendarToday, MedicalServices,
  Settings, KeyboardArrowUp, KeyboardArrowDown,
  Monitor, Schedule, PersonAdd
} from '@mui/icons-material';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';


// ====================== DATA ====================== //
const monthlyData = [
  { name: 'Jan', patients: 40 }, { name: 'Feb', patients: 60 },
  { name: 'Mar', patients: 30 }, { name: 'Apr', patients: 80 },
  { name: 'May', patients: 50 }, { name: 'Jun', patients: 70 },
];

const appointments = [
  { name: 'Boomam', role:'Appointment', time: '12am', day:'Deser Day', color:"#32d974", avatar: "/doctor1.png" },
  { name: 'Boomam', role:'Appointment', time: '16pm', day:'Deser Day', color:"#f9c94e", avatar: "/doctor2.png" },
  { name: 'Bcomam', role:'Appointment', time: '20pm', day:'Deser Day', color:"#32d974", avatar: "/doctor3.png" },
];


// ====================== MAIN UI ====================== //
export default function Dashboard() {
  return (
    <Box sx={{ display:'flex', bgcolor:'#f5f7fa', minHeight:'100vh' }}>

      {/* ================= SIDEBAR ================= */}
      <Box sx={{
        width:260, bgcolor:"white", p:3, borderRight:"1px solid #e5e5e5",
        display:"flex", flexDirection:"column", gap:3
      }}>
        <Typography variant="h5" fontWeight="bold" sx={{mb:3, display:'flex', alignItems:'center', gap:1}}>
          <Avatar sx={{bgcolor:"#0d47a1"}} /> Hashboard
        </Typography>

        {[
          {icon:<DashboardIcon/>, text:"Dashboard", active:true},
          {icon:<People/>, text:"Patients"},
          {icon:<CalendarToday/>, text:"Appointments"},
          {icon:<MedicalServices/>, text:"Doctors"},
          {icon:<Settings/>, text:"Settings"},
        ].map(item => (
          <Box key={item.text} sx={{
            display:'flex',alignItems:"center",gap:2,p:1.4,borderRadius:2,
            bgcolor:item.active ? "#0d47a1" : "transparent",
            color:item.active ? "white":"#333",
            cursor:"pointer",
            "&:hover":{ bgcolor:item.active ? "#08306b":"#e9f1ff"}
          }}>
            {item.icon}<Typography>{item.text}</Typography>
          </Box>
        ))}

        {/* Gender Distribution */}
        <Paper sx={{p:3, mt:"auto", borderRadius:4, bgcolor:"#e8f2ff"}}>
          <Typography fontWeight="bold">Gender Statistics</Typography>
          <Box sx={{mt:2}}>
            {[
              ["Male", "60%"],
              ["Female","35%"],
              ["Others","5%"],
            ].map(([g,v])=>(
              <Box key={g} sx={{display:"flex",justifyContent:"space-between",my:1}}>
                <Typography>{g}</Typography>
                <Typography fontWeight="bold" color="#0d47a1">{v}</Typography>
              </Box>
            ))}
          </Box>
        </Paper>
      </Box>



      {/* ================= MAIN CONTENT ================= */}
      <Box sx={{flex:1,p:4}}>
        
        <Typography variant="h4" fontWeight="bold" mb={4}>
          Welcome Back, Admin!
        </Typography>


        {/* ====== TOP STATS CARDS ====== */}
        <Grid container spacing={3} mb={4}>
          {[
            {label:"New Patients This Week",value:11,icon:<Monitor/>},
            {label:"Total Appointments",value:23,icon:<Schedule/>},
            {label:"Pending Tests",value:51,icon:<PersonAdd/>},
          ].map((stat,i)=>(
            <Grid item xs={12} md={4} key={i}>
              <Card sx={{ borderRadius:4, p:2, boxShadow:"0 4px 20px rgba(0,0,0,0.05)" }}>
                <CardContent sx={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                  
                  <Box>
                    <Typography sx={{color:"gray", fontSize:14}}>{stat.label}</Typography>
                    <Typography sx={{fontSize:32, fontWeight:"bold"}}>{stat.value}</Typography>
                  </Box>

                  <Avatar sx={{bgcolor:"#0d47a1", width:46,height:46}}>
                    {stat.icon}
                  </Avatar>

                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>



        <Grid container spacing={3}>

          {/* ====== UPCOMING APPOINTMENTS ====== */}
          <Grid item xs={12} md={6}>
            <Card sx={{p:3,borderRadius:4}}>
              <Typography variant="h6" fontWeight="bold">Upcoming Uures</Typography>

              <Box sx={{display:"flex",justifyContent:"space-between",mt:1}}>
                <Typography color="gray">Overview</Typography>
                <Box>
                  <Avatar sx={{bgcolor:"#e9edff",mr:1, cursor:'pointer'}}><KeyboardArrowUp/></Avatar>
                  <Avatar sx={{bgcolor:"#e9edff",cursor:'pointer'}}><KeyboardArrowDown/></Avatar>
                </Box>
              </Box>

              <List sx={{mt:2}}>
                {appointments.map((a,i)=>(
                  <ListItem key={i} sx={{
                    bgcolor:"#f8f9ff",p:2,borderRadius:3,mb:1,
                    display:"flex",alignItems:"center",gap:2
                  }}>
                    <ListItemAvatar>
                      <Avatar src={a.avatar}/>
                    </ListItemAvatar>
                    <ListItemText primary={a.name} secondary={`${a.role} • ${a.time}`} />
                    <Button variant="contained" sx={{
                      bgcolor:a.color,textTransform:"none",
                      px:3,borderRadius:2,fontWeight:"bold"
                    }}>
                      View
                    </Button>
                  </ListItem>
                ))}
              </List>
            </Card>
          </Grid>



          {/* ====== CHART ====== */}
          <Grid item xs={12} md={6}>
            <Card sx={{p:3,borderRadius:4,height:380}}>
              <Typography variant="h6" fontWeight="bold">Monthly Patient Intake</Typography>

              <ResponsiveContainer width="100%" height="80%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2}/>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="patients" fill="#0d47a1" radius={[10,10,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Grid>

        </Grid>
      </Box>
    </Box>
  );
}
//testing for  the git 