import { Settings, Eye, EyeOff } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

interface ConfigurationPanelProps {
  open: boolean;
  onClose: () => void;
  reduceMotion: boolean;
  onReduceMotionChange: (value: boolean) => void;
}

export function ConfigurationPanel({ 
  open, 
  onClose, 
  reduceMotion, 
  onReduceMotionChange 
}: ConfigurationPanelProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="glass-panel border-[#2a2f3a]/50 glow-border-cyan max-w-2xl text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Settings className="w-6 h-6 text-[#00d9ff]" />
            Configuration Panel
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          {/* Environment Status */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Environment Status</h3>
            <div className="space-y-3">
              <div className="glass-panel p-4 rounded-lg border border-[#2a2f3a]/50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white">Cortensor API</p>
                    <p className="text-sm text-[#a0aec0] font-mono">Mock Mode - No API key required</p>
                  </div>
                  <Badge className="bg-[#00d9ff]/20 text-[#00d9ff] border-[#00d9ff]/40">
                    ACTIVE
                  </Badge>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-lg border border-[#2a2f3a]/50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white">Monitoring Interval</p>
                    <p className="text-sm text-[#a0aec0] font-mono">5 seconds (default)</p>
                  </div>
                  <Badge className="bg-[#00d9ff]/20 text-[#00d9ff] border-[#00d9ff]/40">
                    CONFIGURED
                  </Badge>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-lg border border-[#2a2f3a]/50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white">PoI Validation</p>
                    <p className="text-sm text-[#a0aec0] font-mono">Redundant inference enabled</p>
                  </div>
                  <Badge className="bg-[#00d9ff]/20 text-[#00d9ff] border-[#00d9ff]/40">
                    ENABLED
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Accessibility Settings */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Accessibility</h3>
            <div className="glass-panel p-4 rounded-lg border border-[#2a2f3a]/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {reduceMotion ? (
                    <EyeOff className="w-5 h-5 text-[#00d9ff]" />
                  ) : (
                    <Eye className="w-5 h-5 text-[#00d9ff]" />
                  )}
                  <div>
                    <Label htmlFor="reduce-motion" className="text-white font-medium cursor-pointer">
                      Reduce Motion
                    </Label>
                    <p className="text-sm text-[#a0aec0]">
                      Disable animations for better performance
                    </p>
                  </div>
                </div>
                <Switch
                  id="reduce-motion"
                  checked={reduceMotion}
                  onCheckedChange={onReduceMotionChange}
                  className="data-[state=checked]:bg-[#00d9ff]"
                />
              </div>
            </div>
          </div>

          {/* System Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">System Information</h3>
            <div className="glass-panel p-4 rounded-lg border border-[#2a2f3a]/50 font-mono text-sm space-y-2">
              <div className="flex justify-between text-[#a0aec0]">
                <span>Version:</span>
                <span className="text-[#00d9ff]">1.0.0-MVP</span>
              </div>
              <div className="flex justify-between text-[#a0aec0]">
                <span>Build:</span>
                <span className="text-[#00d9ff]">Cortensor Hackathon #4</span>
              </div>
              <div className="flex justify-between text-[#a0aec0]">
                <span>Mode:</span>
                <span className="text-[#00d9ff]">Development</span>
              </div>
              <div className="flex justify-between text-[#a0aec0]">
                <span>Uptime:</span>
                <span className="text-[#00d9ff]">{new Date().toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
