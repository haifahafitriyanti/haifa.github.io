import { Mail, Trash2, Calendar, User, MessageSquare } from 'lucide-react';

interface InboxMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

interface InboxHubProps {
  messages: InboxMessage[];
  onDeleteMessage: (id: string) => void;
  onClearAll: () => void;
}

export default function InboxHub({ messages, onDeleteMessage, onClearAll }: InboxHubProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-white flex items-center gap-2">
          <Mail className="h-4 w-4 text-teal-400" />
          <span>Inquiries Inbox ({messages.length})</span>
        </h3>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs text-red-400 hover:text-red-300 transition-colors flex items-center gap-1 cursor-pointer"
          >
            Clear All
          </button>
        )}
      </div>

      {messages.length === 0 ? (
        <div className="text-center py-8 rounded-xl border border-dashed border-slate-800 bg-slate-900/30 p-4">
          <MessageSquare className="h-8 w-8 text-slate-600 mx-auto mb-2" />
          <p className="text-sm text-slate-400 font-medium">No messages yet</p>
          <p className="text-xs text-slate-500 mt-1">
            Sentences submitted via the contact form on your portfolio will show up here in real time.
          </p>
        </div>
      ) : (
        <div className="max-h-[300px] overflow-y-auto space-y-3 pr-1 no-scrollbar">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 flex flex-col gap-1.5 text-xs text-slate-300 relative group"
            >
              <button
                type="button"
                onClick={() => onDeleteMessage(msg.id)}
                className="absolute top-2 right-2 text-slate-500 hover:text-red-400 p-1 rounded-md transition-colors cursor-pointer"
                title="Delete Inquiry"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>

              <div className="flex items-center gap-2 font-semibold text-white">
                <User className="h-3 w-3 text-teal-400" />
                <span>{msg.name}</span>
                <span className="text-slate-500 font-normal">({msg.email})</span>
              </div>

              <div className="text-slate-400 font-medium text-[11px] flex items-center gap-1">
                <Calendar className="h-3 w-3 text-slate-500" />
                <span>{msg.timestamp}</span>
              </div>

              {msg.subject && (
                <div className="text-teal-400 font-semibold mt-1">
                  Sub: {msg.subject}
                </div>
              )}

              <p className="text-slate-300 bg-slate-900/40 p-2 rounded mt-1 border border-slate-900 leading-relaxed italic">
                "{msg.message}"
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
