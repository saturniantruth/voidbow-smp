
export function CreateTopicPage({
  sectionName,
  onCancel,
  onSubmit,
}: {
  sectionName: string;
  onCancel: () => void;
  onSubmit: (title: string, description: string) => void;
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (title.trim().length < 3 || description.trim().length < 2) {
      alert('Please enter a title and message.');
      return;
    }

    setLoading(true);
    await onSubmit(title, description);
    setLoading(false);
  };

  return (
    <div>
      <Breadcrumbs
        trail={[
          { label: 'Forum Index', page: 'home' },
          { label: sectionName, page: null },
          { label: 'New Topic', page: null },
        ]}
        onNavigate={() => onCancel()}
      />

      <div className="bg-[#29451F] border border-[#1d3315] px-3 py-1.5">
        <h2 className="text-[12px] font-bold text-[#F1EFDF]">
          Create a new topic
        </h2>
      </div>

      <form
        onSubmit={handleSubmit}
        className="border border-[#C9C6B3] border-t-0 bg-[#F1EFDF] p-4"
      >
        <p className="text-[11px] text-[#777568] mb-4">
          Posting in: <strong>{sectionName}</strong>
        </p>

        <label className="block text-[11px] font-bold text-[#5c5a4e] mb-3">
          Topic title
          <input
            required
            minLength={3}
            maxLength={100}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter your topic title..."
            className="block w-full mt-1 border border-[#C9C6B3] bg-white p-2 font-normal text-[12px] outline-none focus:border-[#526B37]"
          />
        </label>

        <label className="block text-[11px] font-bold text-[#5c5a4e] mb-4">
          Message
          <textarea
            required
            minLength={2}
            maxLength={10000}
            rows={8}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Write your post here..."
            className="block w-full mt-1 border border-[#C9C6B3] bg-white p-2 font-normal text-[12px] outline-none focus:border-[#526B37] resize-y"
          />
        </label>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#526B37] border border-[#29451F] px-4 py-2 text-[12px] font-bold text-[#F1EFDF] hover:bg-[#29451F] disabled:opacity-50"
          >
            {loading ? 'Publishing...' : 'Publish Topic'}
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="border border-[#C9C6B3] px-4 py-2 text-[12px] text-[#5c5a4e] hover:bg-[#E7E4D2]"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
