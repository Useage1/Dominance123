import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Grid,
  Checkbox,
  FormControlLabel,
  Box,
} from '@mui/material';
import { appData } from '../../data/data';
import './SubmitWorkRequestDialog.css';

interface SubmitWorkRequestDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SubmitWorkRequestDialog({ open, onClose }: SubmitWorkRequestDialogProps) {
  const [formData, setFormData] = useState({
    requestType: '',
    primaryContact: '',
    priority: '',
    urgencyReason: '',
    requestTitle: '',
    requestDetails: '',
    attachments: null as File[] | null,
    dataCompliance: false,
  });

  const handleChange = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleClear = () => {
    setFormData({
      requestType: '',
      primaryContact: '',
      priority: '',
      urgencyReason: '',
      requestTitle: '',
      requestDetails: '',
      attachments: null,
      dataCompliance: false,
    });
  };

  const handleSave = () => {
    console.log('Form data:', formData);
    // Handle save logic here
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth className="submit-dialog">
      <DialogTitle className="dialog-title">Submit Tool Request or Issue</DialogTitle>
      <DialogContent className="dialog-content">
        <Grid container spacing={2}>
          {/* Left Column */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth size="small" margin="dense">
              <InputLabel>Type of Request*</InputLabel>
              <Select
                value={formData.requestType}
                onChange={(e) => handleChange('requestType', e.target.value)}
                label="Type of Request*"
              >
                {appData.formData.requestTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Right Column */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth size="small" margin="dense">
              <InputLabel>Primary Contact*</InputLabel>
              <Select
                value={formData.primaryContact}
                onChange={(e) => handleChange('primaryContact', e.target.value)}
                label="Primary Contact*"
              >
                {appData.formData.primaryContacts.map((contact) => (
                  <MenuItem key={contact} value={contact}>
                    {contact}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Left Column */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth size="small" margin="dense">
              <InputLabel>Priority*</InputLabel>
              <Select
                value={formData.priority}
                onChange={(e) => handleChange('priority', e.target.value)}
                label="Priority*"
              >
                {appData.formData.priorities.map((priority) => (
                  <MenuItem key={priority} value={priority}>
                    {priority}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Right Column */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth size="small" margin="dense">
              <InputLabel>Urgency Reason*</InputLabel>
              <Select
                value={formData.urgencyReason}
                onChange={(e) => handleChange('urgencyReason', e.target.value)}
                label="Urgency Reason*"
              >
                {appData.formData.urgencyReasons.map((reason) => (
                  <MenuItem key={reason} value={reason}>
                    {reason}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Request Title - Full Width */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              margin="dense"
              label="Request Title"
              placeholder="Write title of the request"
              value={formData.requestTitle}
              onChange={(e) => handleChange('requestTitle', e.target.value)}
            />
          </Grid>

          {/* Request Details - Full Width */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              margin="dense"
              label="Request Details*"
              placeholder="Describe your request in detail"
              multiline
              rows={4}
              value={formData.requestDetails}
              onChange={(e) => handleChange('requestDetails', e.target.value)}
              inputProps={{ maxLength: 1000 }}
              helperText={`${formData.requestDetails.length}/1000 characters`}
            />
          </Grid>

          {/* Attachments */}
          <Grid item xs={12}>
            <Box className="file-upload-container">
              <Button variant="outlined" component="label" size="small">
                Choose files...
                <input
                  type="file"
                  hidden
                  multiple
                  onChange={(e) => handleChange('attachments', e.target.files ? Array.from(e.target.files) : null)}
                />
              </Button>
              {formData.attachments && (
                <Box ml={2} className="file-list">
                  {formData.attachments.map((file, index) => (
                    <span key={index} className="file-name">
                      {file.name}
                    </span>
                  ))}
                </Box>
              )}
            </Box>
          </Grid>

          {/* Data Compliance */}
          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.dataCompliance}
                  onChange={(e) => handleChange('dataCompliance', e.target.checked)}
                  size="small"
                />
              }
              label="I'm not including ITAR, EAR, Classified, or other protected data"
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions className="dialog-actions">
        <Button onClick={handleSave} variant="contained" color="success" size="small">
          Save
        </Button>
        <Button onClick={handleClear} variant="contained" color="error" size="small">
          Clear
        </Button>
      </DialogActions>
    </Dialog>
  );
}