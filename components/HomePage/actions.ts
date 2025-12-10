export const handleSubmit = async (formData: FormData) => {
  "use server";

  try {
    const rawFormData = {
      prompt: formData.get("prompt"),
    };

    const result = await fetch("http://localhost:3000/api/hello", {
      headers: {
        "Content-Type": "application/json",
      },
      method: "post",
      body: JSON.stringify({
        rawFormData,
      }),
    }).then((respond) => respond.json());
    console.log(result);
  } catch (error) {
    console.error(error);
  }
};
