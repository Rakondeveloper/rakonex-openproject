import ArchivedFilterButton from "@/components/ArchivedFilterButton";
import EmptyWithIcon from "@/components/EmptyWithIcon";
import SearchInput from "@/components/SearchInput";
import useAuthorization from "@/hooks/useAuthorization";
import Layout from "@/layouts/MainLayout";
import { redirectTo, reloadWithQuery } from "@/utils/route";
import { usePage } from "@inertiajs/react";
import { Button, Center, Grid, Group, SimpleGrid } from "@mantine/core";
import { IconPlus, IconSearch } from "@tabler/icons-react";
import ProjectCard from "./Index/ProjectCard";

const ProjectsIndex = () => {
  const { items } = usePage().props;
  const { isAdmin } = useAuthorization();

  const search = (search) => reloadWithQuery({ search });

  return (
    <>
      <Grid justify="space-between" align="center" pr={{ base: 0, sm: 52 }} gutter="md">
        <Grid.Col span="content">
          <Group gap="sm">
            <SearchInput placeholder="Search projects" search={search} />
            {isAdmin() && <ArchivedFilterButton />}
          </Group>
        </Grid.Col>
        <Grid.Col span="content">
          {can("create project") && (
            <Button
              leftSection={<IconPlus size={15} stroke={1.8} />}
              radius="xl"
              h={40}
              px={18}
              onClick={() => redirectTo("projects.create")}
            >
              Create
            </Button>
          )}
        </Grid.Col>
      </Grid>

      {items.length ? (
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing={20} mt="xl">
          {items.map((item) => (
            <ProjectCard item={item} key={item.id} />
          ))}
        </SimpleGrid>
      ) : (
        <Center mih={400}>
          <EmptyWithIcon
            title="No projects found"
            subtitle="or you do not have access to any of them"
            icon={IconSearch}
          />
        </Center>
      )}
    </>
  );
};

ProjectsIndex.layout = (page) => <Layout title="Projects">{page}</Layout>;

export default ProjectsIndex;
