"use client";

import { useState } from "react";
import {
	Container,
	Title,
	Text,
	Card,
	Textarea,
	Button,
	Group,
	Stack,
	Rating,
	Box,
	Grid,
} from "@mantine/core";
import { IconBook, IconUser, IconDeviceDesktop } from "@tabler/icons-react";

interface ReviewData {
	courseRating: number;
	courseComment: string;
	instructorRating: number;
	instructorComment: string;
	platformRating: number;
	platformComment: string;
}

interface RatingSectionProps {
	value: number;
	onChange: (value: number) => void;
	label: string;
	required?: boolean;
}

function RatingSection({
	value,
	onChange,
	label,
	required = false,
}: RatingSectionProps) {
	return (
		<Stack gap="xs">
			<Text size="sm" fw={500}>
				{label}{" "}
				{required && (
					<Text component="span" c="#FF0000">
						*
					</Text>
				)}
			</Text>
			<Rating value={value} onChange={onChange} size="lg" color="yellow" />
		</Stack>
	);
}

export function ThreePartReviewForm() {
	const [formData, setFormData] = useState<ReviewData>({
		courseRating: 0,
		courseComment: "",
		instructorRating: 0,
		instructorComment: "",
		platformRating: 0,
		platformComment: "",
	});

	const handleChange = (field: keyof ReviewData, value: string | number) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	const isSubmitEnabled =
		formData.courseRating > 0 &&
		formData.instructorRating > 0 &&
		formData.platformRating > 0;

	const handleSubmit = () => {
		console.log(formData);
	};

	return (
		<Container size="md" py={{ base: "md", sm: "xl" }}>
			<Stack gap="xl">
				{/* Header */}
				<Box ta="center">
					<Title order={1} mb="xs">
						Student Review Form
					</Title>
					<Text c="dimmed">
						Please provide your feedback on the course, instructor, and platform
					</Text>
				</Box>

				{/* Form Cards */}
				<Grid gutter={{ base: "md", md: "xl" }}>
					{/* Course Feedback */}
					<Grid.Col span={12}>
						<Card shadow="sm" padding="lg" radius="md" withBorder>
							<Card.Section inheritPadding py="xs">
								<Group gap="sm">
									<IconBook size={20} />
									<Title order={3} size="h4">
										Course Feedback
									</Title>
								</Group>
								<Text size="sm" c="dimmed" mt="xs">
									Rate and comment on the course content and structure
								</Text>
							</Card.Section>

							<Stack gap="md" mt="md">
								<RatingSection
									value={formData.courseRating}
									onChange={(val) => handleChange("courseRating", val)}
									label="Course Rating"
									required
								/>
								<Textarea
									label="Course Comments (Optional)"
									placeholder="Share your thoughts about the course..."
									value={formData.courseComment}
									onChange={(e) =>
										handleChange("courseComment", e.currentTarget.value)
									}
									minRows={3}
									autosize
								/>
							</Stack>
						</Card>
					</Grid.Col>

					{/* Instructor Feedback */}
					<Grid.Col span={12}>
						<Card shadow="sm" padding="lg" radius="md" withBorder>
							<Card.Section inheritPadding py="xs">
								<Group gap="sm">
									<IconUser size={20} />
									<Title order={3} size="h4">
										Instructor Feedback
									</Title>
								</Group>
								<Text size="sm" c="dimmed" mt="xs">
									Rate and comment on the instructor&apos;s teaching
									effectiveness
								</Text>
							</Card.Section>

							<Stack gap="md" mt="md">
								<RatingSection
									value={formData.instructorRating}
									onChange={(val) => handleChange("instructorRating", val)}
									label="Instructor Rating"
									required
								/>
								<Textarea
									label="Instructor Comments (Optional)"
									placeholder="Share your thoughts about the instructor..."
									value={formData.instructorComment}
									onChange={(e) =>
										handleChange("instructorComment", e.currentTarget.value)
									}
									minRows={3}
									autosize
								/>
							</Stack>
						</Card>
					</Grid.Col>

					{/* Platform Feedback */}
					<Grid.Col span={12}>
						<Card shadow="sm" padding="lg" radius="md" withBorder>
							<Card.Section inheritPadding py="xs">
								<Group gap="sm">
									<IconDeviceDesktop size={20} />
									<Title order={3} size="h4">
										Platform Feedback
									</Title>
								</Group>
								<Text size="sm" c="dimmed" mt="xs">
									Rate and comment on the learning platform experience
								</Text>
							</Card.Section>

							<Stack gap="md" mt="md">
								<RatingSection
									value={formData.platformRating}
									onChange={(val) => handleChange("platformRating", val)}
									label="Platform Rating"
									required
								/>
								<Textarea
									label="Platform Comments (Optional)"
									placeholder="Share your thoughts about the platform..."
									value={formData.platformComment}
									onChange={(e) =>
										handleChange("platformComment", e.currentTarget.value)
									}
									minRows={3}
									autosize
								/>
							</Stack>
						</Card>
					</Grid.Col>
				</Grid>

				{/* Submit */}
				<Group justify="center" mt="xl">
					<Button
						onClick={handleSubmit}
						disabled={!isSubmitEnabled}
						size="md"
						radius="md"
						variant="filled"
						w={{ base: "100%", sm: "auto" }}
					>
						Submit Review
					</Button>
				</Group>
			</Stack>
		</Container>
	);
}
