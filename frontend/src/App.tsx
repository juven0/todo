import { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  CircularProgress,
  Alert,
  Snackbar,
  Fab,
  Stack,
} from '@mui/material';
import {
  Add as AddIcon,
  CheckCircle as CheckCircleIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import TaskCard from './components/TaskCard';
import TaskDialog from './components/TaskDialog';
import { taskService } from './services/api';
import type { Task, CreateTaskDto } from './types/task.types';

interface SnackbarState {
  open: boolean;
  message: string;
  severity: 'success' | 'error' | 'info' | 'warning';
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    open: false,
    message: '',
    severity: 'success',
  });

  useEffect(() => {
    loadTasks();
  },[]);

  const loadTasks = async (): Promise<void> => {
    try {
      setLoading(true);
      const data = await taskService.getAllTasks();
      setTasks(data);
    } catch (error) {
      showSnackbar('Erreur lors du chargement des tâches', 'error');
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData: CreateTaskDto): Promise<void> => {
    try {
      await taskService.createTask(taskData);
      await loadTasks();
      setDialogOpen(false);
      showSnackbar('Tâche créée avec succès !', 'success');
    } catch (error) {
      showSnackbar('Erreur lors de la création de la tâche', 'error');
      console.error('Error creating task:', error);
    }
  };

  const handleUpdateTask = async (taskData: CreateTaskDto): Promise<void> => {
    if (!editingTask) return;
    
    try {
      await taskService.updateTask(editingTask.id, taskData);
      await loadTasks();
      setDialogOpen(false);
      setEditingTask(null);
      showSnackbar('Tâche mise à jour avec succès !', 'success');
    } catch (error) {
      showSnackbar('Erreur lors de la mise à jour de la tâche', 'error');
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteTask = async (taskId: string): Promise<void> => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      try {
        await taskService.deleteTask(taskId);
        await loadTasks();
        showSnackbar('Tâche supprimée avec succès !', 'success');
      } catch (error) {
        showSnackbar('Erreur lors de la suppression de la tâche', 'error');
        console.error('Error deleting task:', error);
      }
    }
  };

  const handleOpenDialog = (task: Task | null = null): void => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  const handleCloseDialog = (): void => {
    setDialogOpen(false);
    setEditingTask(null);
  };

  const handleSaveTask = (taskData: CreateTaskDto): void => {
    if (editingTask) {
      handleUpdateTask(taskData);
    } else {
      handleCreateTask(taskData);
    }
  };

  const showSnackbar = (message: string, severity: SnackbarState['severity'] = 'success'): void => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = (): void => {
    setSnackbar({ ...snackbar, open: false });
  };

  const getTaskStats = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayTasks = tasks.filter((task) => task.date === today);
    return {
      total: tasks.length,
      today: todayTasks.length,
    };
  };

  const stats = getTaskStats();

  return (
    <>
      <div className="background-decoration" />
      
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box className="fade-in" sx={{ mb: 6 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              mb: 4,
              flexWrap: 'wrap',
              gap: 3,
            }}
          >
            <Box>
              <Typography
                variant="h1"
                sx={{
                  background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 1,
                }}
              >
                TaskFlow
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ fontSize: '1.1rem', maxWidth: 500 }}
              >
                Organisez votre journée avec élégance et efficacité
              </Typography>
            </Box>

            <Button
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog()}
              sx={{
                background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                boxShadow: '0 8px 24px rgba(99, 102, 241, 0.3)',
              }}
            >
              Nouvelle tâche
            </Button>
          </Box>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ mb: 4 }}
          >
            <Box
              sx={{
                flex: 1,
                p: 3,
                borderRadius: 4,
                background: 'linear-gradient(135deg, #FFFFFF 0%, #F0F9FF 100%)',
                border: '2px solid #DBEAFE',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                }}
              >
                <CheckCircleIcon sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="h3" sx={{ fontWeight: 700, color: '#1F2937' }}>
                  {stats.total}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Tâches au total
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                flex: 1,
                p: 3,
                borderRadius: 4,
                background: 'linear-gradient(135deg, #FFFFFF 0%, #FFF1F2 100%)',
                border: '2px solid #FCE7F3',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                }}
              >
                <TrendingUpIcon sx={{ fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="h3" sx={{ fontWeight: 700, color: '#1F2937' }}>
                  {stats.today}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Pour aujourd'hui
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="400px"
          >
            <CircularProgress size={60} thickness={4} />
          </Box>
        ) : tasks.length === 0 ? (
          <Box
            className="fade-in"
            sx={{
              textAlign: 'center',
              py: 10,
              px: 3,
              background: 'linear-gradient(135deg, #FFFFFF 0%, #F9FAFB 100%)',
              borderRadius: 6,
              border: '2px dashed #E5E7EB',
            }}
          >
            <Typography
              variant="h3"
              gutterBottom
              sx={{ color: 'text.secondary', mb: 2 }}
            >
              Aucune tâche pour le moment
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Commencez par créer votre première tâche
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog()}
              sx={{
                background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
                px: 5,
                py: 1.5,
              }}
            >
              Créer une tâche
            </Button>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {tasks.map((task, index) => (
              <Grid
                item
                xs={12}
                md={6}
                key={task.id}
                sx={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <TaskCard
                  task={task}
                  onEdit={handleOpenDialog}
                  onDelete={handleDeleteTask}
                />
              </Grid>
            ))}
          </Grid>
        )}

        <Fab
          color="primary"
          aria-label="add"
          onClick={() => handleOpenDialog()}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            display: { xs: 'flex', sm: 'none' },
            background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
            boxShadow: '0 8px 24px rgba(99, 102, 241, 0.4)',
          }}
        >
          <AddIcon />
        </Fab>
      </Container>

      <TaskDialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        onSave={handleSaveTask}
        task={editingTask}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{
            width: '100%',
            borderRadius: 3,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}

export default App;