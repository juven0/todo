import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Box,
  Chip,
  Stack,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  CalendarToday as CalendarIcon,
} from '@mui/icons-material';
import { format, isPast, isToday, isTomorrow } from 'date-fns';
import { fr } from 'date-fns/locale';
import type { Task } from '../types/task.types';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete }) => {
  const taskDate = new Date(task.date);
  const isOverdue = isPast(taskDate) && !isToday(taskDate);
  const isUpcoming = isToday(taskDate) || isTomorrow(taskDate);

  const getDateLabel = (): string => {
    if (isToday(taskDate)) return "Aujourd'hui";
    if (isTomorrow(taskDate)) return 'Demain';
    return format(taskDate, 'dd MMMM yyyy', { locale: fr });
  };

  const getDateColor = (): 'error' | 'warning' | 'default' => {
    if (isOverdue) return 'error';
    if (isUpcoming) return 'warning';
    return 'default';
  };

  return (
    <Card
      className="slide-in"
      sx={{
        position: 'relative',
        overflow: 'visible',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '4px',
          height: '100%',
          background: isOverdue
            ? 'linear-gradient(180deg, #EF4444 0%, #DC2626 100%)'
            : isUpcoming
            ? 'linear-gradient(180deg, #F59E0B 0%, #D97706 100%)'
            : 'linear-gradient(180deg, #6366F1 0%, #4F46E5 100%)',
          borderRadius: '20px 0 0 20px',
        },
      }}
    >
      <CardContent sx={{ pl: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box flex={1} mr={2}>
            <Typography
              variant="h4"
              gutterBottom
              sx={{
                fontWeight: 600,
                color: 'text.primary',
                mb: 1,
              }}
            >
              {task.title}
            </Typography>
            
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                mb: 2,
                lineHeight: 1.7,
              }}
            >
              {task.description}
            </Typography>

            <Stack direction="row" spacing={1} alignItems="center">
              <Chip
                icon={<CalendarIcon sx={{ fontSize: '1rem' }} />}
                label={getDateLabel()}
                size="small"
                color={getDateColor()}
                variant={isOverdue || isUpcoming ? 'filled' : 'outlined'}
                sx={{
                  fontWeight: 500,
                  fontSize: '0.85rem',
                }}
              />
            </Stack>
          </Box>

          <Stack direction="row" spacing={0.5}>
            <IconButton
              onClick={() => onEdit(task)}
              sx={{
                color: 'primary.main',
                '&:hover': {
                  backgroundColor: 'primary.light',
                  color: 'white',
                },
                transition: 'all 0.2s',
              }}
            >
              <EditIcon />
            </IconButton>
            <IconButton
              onClick={() => onDelete(task.id)}
              sx={{
                color: 'error.main',
                '&:hover': {
                  backgroundColor: 'error.main',
                  color: 'white',
                },
                transition: 'all 0.2s',
              }}
            >
              <DeleteIcon />
            </IconButton>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TaskCard;