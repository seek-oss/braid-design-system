"use strict";(Array.isArray(self.webpackChunksite)?self.webpackChunksite:self.webpackChunksite=[]).push([[57],{9347(e,n,t){t.d(n,{A:()=>o});let a=["Layouts","Sections","Patterns","Components"],o=[],i={BrandedContainer:[{group:"Sections",name:"Branded container",description:"Full bleed",code:`<Box background="brand" paddingY="xlarge">
  <PageBlock width="medium">
    <Stack space="large">
      <Heading level="2">Heading</Heading>

      <Text>
        Combines a <Strong>Heading level 2</Strong> with a{" "}
        <Strong>large Stack</Strong> spacing content groups within the section.
        <br />
        Uses a <Strong>PageBlock</Strong> inside the section to maintain screen
        gutters on small screens.
      </Text>

      <Text>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis
        cursus quam nec volutpat. In hac habitasse platea dictumst. Praesent
        egestas erat id mollis imperdiet. Vestibulum non commodo nisi, sed
        tempus magna. Duis a malesuada diam.
      </Text>
    </Stack>
  </PageBlock>
</Box>`},{group:"Sections",name:"Branded container",description:"Rounded from desktop (full bleed below)",code:`<Box paddingX={{ desktop: "gutter" }}>
  <ContentBlock width="large">
    <Box
      background="brand"
      paddingY="xlarge"
      borderRadius={{ desktop: "xlarge" }}
    >
      <PageBlock width="medium">
        <Stack space="large">
          <Heading level="2">Heading</Heading>

          <Text>
            Combines a <Strong>Heading level 2</Strong> with a{" "}
            <Strong>large Stack</Strong> spacing content groups within the
            section.
            <br />
            Uses a <Strong>PageBlock</Strong> inside the section to maintain
            screen gutters on small screens.
          </Text>

          <Text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. In
            convallis cursus quam nec volutpat. In hac habitasse platea
            dictumst. Praesent egestas erat id mollis imperdiet. Vestibulum non
            commodo nisi, sed tempus magna. Duis a malesuada diam.
          </Text>
        </Stack>
      </PageBlock>
    </Box>
  </ContentBlock>
</Box>`}],CardList:[{group:"Sections",name:"Card list",code:`<PageBlock width="medium">
  <Stack space="medium">
    <Heading level="3">Heading (optional)</Heading>
    <Stack component="ul" space="small">
      {[1, 2, 3].map((item) => (
        <Box component="li" key={item}>
          <Card component="article">
            <Stack space="medium">
              <Stack space="small">
                <Spread space="small">
                  <Heading level="4">Heading level 4</Heading>
                  <OverflowMenu label="Options">
                    <MenuItem icon={<IconNote />}>Menu item 1</MenuItem>
                    <MenuItem icon={<IconBookmark />}>Menu item 2</MenuItem>
                  </OverflowMenu>
                </Spread>
                <Text>Standard text</Text>
              </Stack>
              <Text>
                Standard text lorem ipsum dolor sit amet consectetur adipiscing
                elit. Vivamus iaculis ut neque sit amet egestas.
              </Text>
              <Text tone="secondary">Standard, secondary text</Text>
              <Actions>
                <Button>Button</Button>
              </Actions>
            </Stack>
          </Card>
        </Box>
      ))}
    </Stack>
  </Stack>
</PageBlock>`}],CompactPage:[{group:"Layouts",name:"Compact Page",code:`<Page footer={<PlaceholderFooter />} footerPosition="belowFold">
  <Stack space="xlarge">
    <PlaceholderHeader />

    <PageBlock width="medium">
      <Stack space="medium">
        <Heading level="2">Compact Page</Heading>

        <Text>
          Combines a <Strong>Heading level 2</Strong> with{" "}
          <Strong>xlarge Stack</Strong> spacing between sections, where each
          section uses a <Strong>medium PageBlock</Strong> to establish content
          max width and consistent screen gutters.
        </Text>

        <Text>
          If providing text immediately below the Heading, consider using{" "}
          <Strong>standard Text</Strong> and grouping with a{" "}
          <Strong>medium Stack</Strong>.
        </Text>

        <Text>
          Use this layout as a starting point where information density needs to
          be optimised.
        </Text>
      </Stack>
    </PageBlock>

    <PageBlock width="medium">
      <Placeholder label="Section" height={300} />
    </PageBlock>

    <PageBlock width="medium">
      <Placeholder label="Section" height={250} />
    </PageBlock>

    <PageBlock width="medium">
      <Placeholder label="Section" height={400} />
    </PageBlock>
  </Stack>
</Page>`}],SpaciousPage:[{group:"Layouts",name:"Spacious Page",code:`<Page footer={<PlaceholderFooter />} footerPosition="belowFold">
  <Stack space="xxxlarge">
    <PlaceholderHeader />

    <PageBlock width="large">
      <Stack space="large">
        <Heading level="1">Spacious Page</Heading>

        <Text size="large">
          Combines a <Strong>Heading level 1</Strong> with{" "}
          <Strong>xxxlarge Stack</Strong> spacing between sections, where each
          section uses a <Strong>large PageBlock</Strong> to establish content
          max width and consistent screen gutters.
        </Text>

        <Text size="large">
          If providing text immediately below the Heading, consider using{" "}
          <Strong>large Text</Strong> and grouping with a{" "}
          <Strong>large Stack</Strong>.
        </Text>

        <Text size="large">
          Use this layout for landing pages and larger form content.
        </Text>
      </Stack>
    </PageBlock>

    <PageBlock width="large">
      <Placeholder label="Section" height={300} />
    </PageBlock>

    <PageBlock width="large">
      <Placeholder label="Section" height={250} />
    </PageBlock>

    <PageBlock width="large">
      <Placeholder label="Section" height={400} />
    </PageBlock>
  </Stack>
</Page>`}],StandardPage:[{group:"Layouts",name:"Standard Page",code:`<Page footer={<PlaceholderFooter />} footerPosition="belowFold">
  <Stack space="xxlarge">
    <PlaceholderHeader />

    <PageBlock width="medium">
      <Stack space="medium">
        <Heading level="2">Standard Page</Heading>

        <Text>
          Combines a <Strong>Heading level 2</Strong> with{" "}
          <Strong>xxlarge Stack</Strong> spacing between sections, where each
          section uses a <Strong>medium PageBlock</Strong> to establish content
          max width and consistent screen gutters.
        </Text>

        <Text>
          If providing text immediately below the Heading, consider using{" "}
          <Strong>standard Text</Strong> and grouping with a{" "}
          <Strong>medium Stack</Strong>.
        </Text>

        <Text>Use this layout as a starting point.</Text>
      </Stack>
    </PageBlock>

    <PageBlock width="medium">
      <Placeholder label="Section" height={300} />
    </PageBlock>

    <PageBlock width="medium">
      <Placeholder label="Section" height={250} />
    </PageBlock>

    <PageBlock width="medium">
      <Placeholder label="Section" height={400} />
    </PageBlock>
  </Stack>
</Page>`}],StandardSection:[{group:"Sections",name:"Standard Section",code:`<PageBlock width="medium">
  <Stack space="medium">
    <Stack space="small">
      <Heading level="3">Heading</Heading>

      <Text tone="secondary">
        Subtitle (optional, consider using secondary tone to avoid clashing with
        content below)
      </Text>
    </Stack>

    <Text>
      Combines a <Strong>Heading level 3</Strong> with a{" "}
      <Strong>medium Stack</Strong> spacing content groups within the section.
    </Text>

    <Text>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis
      cursus quam nec volutpat. In hac habitasse platea dictumst. Praesent
      egestas erat id mollis imperdiet. Vestibulum non commodo nisi, sed tempus
      magna. Duis a malesuada diam.
    </Text>

    <Actions>
      <Button>Action (optional)</Button>
    </Actions>
  </Stack>
</PageBlock>`}],BulkActions:[{group:"Patterns",name:"Bulk actions",code:`<>
  {setDefaultState("one", false)}
  {setDefaultState("two", false)}
  {setDefaultState("three", false)}
  <Stack space="large">
    <Inline space="medium" alignY="center">
      <CheckboxStandalone
        aria-label="Select all"
        checked={[getState("one"), getState("two"), getState("three")]}
        onChange={({ currentTarget: { checked } }) => {
          setState("one", checked)
          setState("two", checked)
          setState("three", checked)
        }}
      />
      {getState("one") || getState("two") || getState("three") ? (
        <Inline space="large">
          <ButtonIcon bleed icon={<IconDownload />} label="Action 1" />
          <ButtonIcon bleed icon={<IconDelete />} label="Action 2" />
        </Inline>
      ) : null}
    </Inline>
    <Columns space="small">
      <Column width="content">
        <Text>
          <CheckboxStandalone
            aria-label="one"
            checked={getState("one")}
            onChange={() => toggleState("one")}
          />
        </Text>
      </Column>
      <Column>
        <Text>Item 1</Text>
      </Column>
    </Columns>
    <Columns space="small">
      <Column width="content">
        <Text>
          <CheckboxStandalone
            aria-label="two"
            checked={getState("two")}
            onChange={() => toggleState("two")}
          />
        </Text>
      </Column>
      <Column>
        <Text>Item 2</Text>
      </Column>
    </Columns>
    <Columns space="small">
      <Column width="content">
        <Text>
          <CheckboxStandalone
            aria-label="three"
            checked={getState("three")}
            onChange={() => toggleState("three")}
          />
        </Text>
      </Column>
      <Column>
        <Text>Item 3</Text>
      </Column>
    </Columns>
  </Stack>
</>`}],DividedLists:[{group:"Patterns",name:"Divided list",code:`<Stack space="xlarge">
  <Heading level="2">Heading</Heading>
  <Stack space="large">
    {[
      {
        title: "Strong text lorem ipsum",
        description: "Secondary text dolor sit amet",
      },
      {
        title: "Strong text",
        description: "Secondary text consectetur adipiscing",
      },
      {
        title: "Strong text ipsum",
        description: "Secondary text vel odio",
      },
    ].map((item) => (
      <Stack key={item.title} space="large">
        <Columns space="small">
          <Column>
            <Stack space="small">
              <Text weight="strong">{item.title}</Text>
              <Text tone="secondary">{item.description}</Text>
            </Stack>
          </Column>
          <Column width="content">
            <ButtonIcon
              variant="transparent"
              icon={<IconEdit />}
              label="Edit"
            />
          </Column>
        </Columns>
        <Divider />
      </Stack>
    ))}
  </Stack>
</Stack>`}],EmptyState:[{group:"Patterns",name:"Empty state (full page)",code:`<ContentBlock width="small">
  <Stack align="center" space={{ mobile: "medium", desktop: "large" }}>
    <Placeholder
      shape="round"
      width={responsiveValue({
        mobile: "96px",
        tablet: "128px",
        desktop: "192px",
      })}
      height={responsiveValue({
        mobile: "96px",
        tablet: "128px",
        desktop: "192px",
      })}
    />
    <Stack space="medium" align="center">
      <Heading level="2" weight="weak" align="center">
        An example empty state
      </Heading>
      <Text tone="secondary" align="center">
        This is a center aligned example with a short summary. You can use a
        button or <TextLink href="#">a TextLink</TextLink> to suit your needs.
      </Text>
      <Actions>
        <Button variant="ghost">Button</Button>
      </Actions>
    </Stack>
  </Stack>
</ContentBlock>`},{group:"Patterns",name:"Empty state (inline)",code:`<Tiles columns={{ mobile: 1, tablet: 3 }} space="small">
  <Card height="full">
    <Stack space="large">
      <Heading level="4">Widget title</Heading>
      <Text>
        Widget content lorem ipsum dolor sit amet, consectetur adipiscing elit
        amet.
      </Text>
    </Stack>
  </Card>
  <Card height="full">
    <Stack space="large">
      <Heading level="4">Widget title</Heading>
      <Notice tone="info">
        <Text>
          We don&rsquo;t have any data for this yet. Please check back later.
        </Text>
      </Notice>
    </Stack>
  </Card>
  <Card height="full">
    <Stack space="large">
      <Heading level="4">Widget title</Heading>
      <Text>
        Widget content lorem ipsum dolor sit amet, consectetur adipiscing elit
        amet.
      </Text>
    </Stack>
  </Card>
</Tiles>`}],ErrorState:[{group:"Patterns",name:"Error state (full page)",code:`<ContentBlock width="small">
  <Stack align="center" space={{ mobile: "medium", desktop: "large" }}>
    <Placeholder
      shape="round"
      width={responsiveValue({
        mobile: "96px",
        tablet: "128px",
        desktop: "192px",
      })}
      height={responsiveValue({
        mobile: "96px",
        tablet: "128px",
        desktop: "192px",
      })}
    />
    <Stack space="medium" align="center">
      <Heading level="2" weight="weak" align="center">
        How an error might look
      </Heading>
      <Text tone="secondary" align="center">
        This is a center aligned example with a short summary. You can use a
        button or <TextLink href="#">a TextLink</TextLink> to suit your needs.
      </Text>
      <Actions>
        <Button variant="ghost">Button</Button>
      </Actions>
    </Stack>
  </Stack>
</ContentBlock>`},{group:"Patterns",name:"Error state (inline)",code:`<Tiles columns={{ mobile: 1, tablet: 3 }} space="small">
  <Card height="full">
    <Stack space="large">
      <Heading level="4">Widget title</Heading>
      <Text>
        Widget content lorem ipsum dolor sit amet, consectetur adipiscing elit
        amet.
      </Text>
    </Stack>
  </Card>
  <Card height="full">
    <Stack space="large">
      <Heading level="4">Widget title</Heading>
      <Notice tone="critical">
        <Text>
          We can&rsquo;t load this data right now. Please check back later.
        </Text>
      </Notice>
    </Stack>
  </Card>
  <Card height="full">
    <Stack space="large">
      <Heading level="4">Widget title</Heading>
      <Text>
        Widget content lorem ipsum dolor sit amet, consectetur adipiscing elit
        amet.
      </Text>
    </Stack>
  </Card>
</Tiles>`}],Forms:[{group:"Patterns",name:"Form",code:`<>
  {setDefaultState("shouldValidate", false)}
  {setDefaultState("Name", "")}
  {setDefaultState("RoleTitle", "")}
  {setDefaultState("textfield", "")}
  <ContentBlock width="small">
    <Stack space="xlarge">
      <Heading level="2">Form heading</Heading>
      <Stack space="large">
        <Stack space="small">
          <TextField
            label="Name"
            onChange={setState("Name")}
            value={getState("Name")}
            reserveMessageSpace
            message={
              getState("shouldValidate") === true &&
              getState("Name").length === 0
                ? "Enter your name"
                : undefined
            }
            tone={
              getState("shouldValidate") === true &&
              getState("Name").length === 0
                ? "critical"
                : undefined
            }
          />
          <TextField
            label="Role title"
            onChange={setState("RoleTitle")}
            value={getState("RoleTitle")}
            reserveMessageSpace
            message={
              getState("shouldValidate") === true &&
              getState("RoleTitle").length === 0
                ? "Enter your role title"
                : undefined
            }
            tone={
              getState("shouldValidate") === true &&
              getState("RoleTitle").length === 0
                ? "critical"
                : undefined
            }
          />
          <TextField
            label="Phone number"
            onChange={setState("textfield")}
            value={getState("textfield")}
            secondaryLabel="optional"
            reserveMessageSpace
          />
        </Stack>
        <Actions>
          <Button
            variant="solid"
            onClick={() => setState("shouldValidate", true)}
          >
            Submit
          </Button>
        </Actions>
      </Stack>
    </Stack>
  </ContentBlock>
</>`},{group:"Patterns",name:"Form (multi-page)",code:`<>
  {setDefaultState("progress", 2)}
  <ContentBlock width="small">
    <Stack space="medium">
      <Stepper label="Linear steps" progress={getState("progress")}>
        <Step>1. First step</Step>
        <Step>2. Second step</Step>
        <Step>3. Third step</Step>
        <Step>4. Fourth step</Step>
      </Stepper>
      <Placeholder height={500} label="Form contents" />
      <Hidden below="tablet">
        <Columns space="none">
          <Column>
            <Inline space="small">
              {getState("progress") > 1 ? (
                <Button
                  icon={<IconArrow direction="left" />}
                  variant="soft"
                  onClick={() => setState("progress", getState("progress") - 1)}
                >
                  Back
                </Button>
              ) : null}
            </Inline>
          </Column>
          <Column>
            <Inline align="right" space="medium">
              <Inline space="small">
                <Button variant="transparent">Save draft</Button>
                {getState("progress") < 4 ? (
                  <Button
                    variant="solid"
                    tone="formAccent"
                    icon={<IconArrow direction="right" />}
                    iconPosition="trailing"
                    onClick={() =>
                      setState("progress", getState("progress") + 1)
                    }
                  >
                    Continue
                  </Button>
                ) : null}
                {getState("progress") > 3 ? (
                  <Button
                    icon={<IconSend />}
                    iconPosition="trailing"
                    tone="brandAccent"
                    onClick={() =>
                      setState("progress", getState("progress") + 1)
                    }
                  >
                    Submit
                  </Button>
                ) : null}
              </Inline>
            </Inline>
          </Column>
        </Columns>
      </Hidden>
      <Hidden above="mobile">
        <Stack space="small">
          <Columns space="xsmall">
            <Column>
              {getState("progress") > 1 ? (
                <Button
                  icon={<IconArrow direction="left" />}
                  variant="soft"
                  onClick={() => setState("progress", getState("progress") - 1)}
                >
                  Back
                </Button>
              ) : null}
            </Column>
            <Column>
              {getState("progress") < 4 ? (
                <Button
                  variant="solid"
                  tone="formAccent"
                  icon={<IconArrow direction="right" />}
                  iconPosition="trailing"
                  onClick={() => setState("progress", getState("progress") + 1)}
                >
                  Continue
                </Button>
              ) : null}
              {getState("progress") > 3 ? (
                <Button
                  icon={<IconSend />}
                  iconPosition="trailing"
                  tone="brandAccent"
                  onClick={() => setState("progress", getState("progress") + 1)}
                >
                  Submit
                </Button>
              ) : null}
            </Column>
          </Columns>
          <Button variant="transparent">Save draft</Button>
        </Stack>
      </Hidden>
    </Stack>
  </ContentBlock>
</>`}],Nudge:[{group:"Patterns",name:"Nudge",code:`<Box background="formAccentSoft" padding="gutter" borderRadius="large">
  <Columns reverse space="gutter" collapseBelow="tablet">
    <Column width="content">
      <Columns space="xsmall">
        <Column>
          <Box
            background="surface"
            borderRadius="full"
            padding={{ mobile: "small", tablet: "medium" }}
            display="inlineBlock"
          >
            <Placeholder
              shape="round"
              label="illo"
              width={responsiveValue({
                mobile: "80px",
                tablet: "96px",
              })}
              height={responsiveValue({
                mobile: "80px",
                tablet: "96px",
              })}
            />
          </Box>
        </Column>
        <Column width="content">
          <ButtonIcon
            variant="transparent"
            icon={<IconClear />}
            label="Close"
            bleed
          />
        </Column>
      </Columns>
    </Column>
    <Column>
      <Stack space="medium">
        <Heading level="4">Create a nudge today</Heading>
        <Text>
          Use a nudge to drive specific behaviour that leads to better outcomes
          for customers or SEEK.
        </Text>
        <Inline space="xsmall">
          <Button>Create nudge</Button>
          <Button variant="transparent">Learn more</Button>
        </Inline>
      </Stack>
    </Column>
  </Columns>
</Box>`},{group:"Patterns",name:"Nudge (small)",code:`<Box background="formAccentSoft" padding="gutter" borderRadius="large">
  <Columns reverse space="gutter" collapseBelow="tablet">
    <Column width="content">
      <Columns space="xsmall">
        <Column>
          <Box
            background="surface"
            borderRadius="full"
            padding={{ mobile: "xsmall", tablet: "small" }}
            display="inlineBlock"
          >
            <Placeholder
              shape="round"
              label="illo"
              width={responsiveValue({
                mobile: "72px",
                tablet: "80px",
              })}
              height={responsiveValue({
                mobile: "72px",
                tablet: "80px",
              })}
            />
          </Box>
        </Column>
        <Column width="content">
          <ButtonIcon
            variant="transparent"
            icon={<IconClear />}
            label="Close"
            bleed
          />
        </Column>
      </Columns>
    </Column>
    <Column>
      <Stack space="small">
        <Text size="large" weight="strong">
          Create a small nudge
        </Text>
        <Text size="small">
          Use a nudge to drive specific behaviour that leads to better outcomes
          for customers or SEEK.
        </Text>
        <Inline space="none">
          <Button size="small">Create nudge</Button>
        </Inline>
      </Stack>
    </Column>
  </Columns>
</Box>`},{group:"Patterns",name:"Nudge (xsmall)",code:`<Box background="formAccentSoft" padding="gutter" borderRadius="large">
  <Columns reverse space="medium" collapseBelow="tablet">
    <Column width="content">
      <Columns space="xsmall">
        <Column>
          <Box
            background="surface"
            borderRadius="full"
            padding={{ mobile: "xxsmall", tablet: "xsmall" }}
            display="inlineBlock"
          >
            <Placeholder
              shape="round"
              label="illo"
              width="72px"
              height="72px"
            />
          </Box>
        </Column>
        <Column width="content">
          <ButtonIcon
            variant="transparent"
            icon={<IconClear />}
            label="Close"
            bleed
          />
        </Column>
      </Columns>
    </Column>
    <Column>
      <Stack space="small">
        <Text weight="strong">Create an xsmall nudge</Text>
        <Text size="small">
          Use a nudge to drive specific behaviour that leads to better outcomes
          for customers or SEEK.
        </Text>
        <Text size="small">
          <TextLinkButton>Create nudge</TextLinkButton>
        </Text>
      </Stack>
    </Column>
  </Columns>
</Box>`}],ServiceOutageBanner:[{group:"Patterns",name:"Service outage banner (widespread)",code:`<>
  {setDefaultState("dialog", false)}
  <Box
    background="criticalLight"
    paddingY="gutter"
    paddingX={{ mobile: "xsmall", tablet: "gutter" }}
  >
    <Stack space="none" align="center">
      <Text icon={<IconCritical />}>
        Critical system outage banner example. Notice how the text wraps across
        different screen sizes. We maximise text width to limit the height of
        the banner.{" "}
        <TextLink href="#" onClick={() => toggleState("dialog")}>
          Read more
        </TextLink>
      </Text>
    </Stack>
  </Box>
  <Dialog
    title="Critical message"
    description={<Text tone="secondary">Optional description</Text>}
    open={getState("dialog")}
    onClose={() => toggleState("dialog")}
  >
    <Placeholder height={100} width="100%" />
  </Dialog>
</>`},{group:"Patterns",name:"Service outage banner (isolated)",code:`<Alert tone="caution" onClose={() => {}} closeLabel="Close info alert">
  <Text>This is a contextual caution message that can be dismissed.</Text>
</Alert>`}],SkeletonLoader:[{group:"Patterns",name:"Skeleton loader",code:`<Card>
  <Stack space="medium">
    <Stack space="xsmall">
      <Box
        background="neutralLight"
        borderRadius="standard"
        style={{
          height: vars.space.xxlarge,
          width: vars.space.xxxlarge,
        }}
      />
      <Box
        background="neutralLight"
        borderRadius="full"
        style={{ height: vars.space.medium, width: "60%" }}
      />
    </Stack>
    <Stack space="xsmall">
      <Box
        background="neutralLight"
        borderRadius="full"
        style={{ height: vars.space.xsmall, width: "90%" }}
      />
      <Box
        background="neutralLight"
        borderRadius="full"
        style={{ height: vars.space.xsmall, width: "90%" }}
      />
      <Box
        background="neutralLight"
        borderRadius="full"
        style={{ height: vars.space.xsmall, width: "60%" }}
      />
    </Stack>
    <Box
      background="neutralLight"
      borderRadius="standard"
      style={{ height: "40px", width: vars.space.xxxlarge }}
    />
  </Stack>
</Card>`}],SocialShare:[{group:"Patterns",name:"Social share",code:`<Inline space="none">
  <MenuRenderer
    offsetSpace="small"
    align="right"
    width="small"
    trigger={(triggerProps) => (
      <Button variant="transparent" icon={<IconShare />} {...triggerProps}>
        Share job
      </Button>
    )}
  >
    <MenuItemLink href="#" target="_blank" icon={<IconSocialFacebook />}>
      Facebook
    </MenuItemLink>
    <MenuItemLink href="#" target="_blank" icon={<IconSocialInstagram />}>
      Instagram
    </MenuItemLink>
    <MenuItemLink href="#" target="_blank" icon={<IconSocialLinkedIn />}>
      LinkedIn
    </MenuItemLink>
    <MenuItemLink href="#" target="_blank" icon={<IconSocialX />}>
      Twitter
    </MenuItemLink>
    <MenuItemLink
      href="#"
      icon={<IconLink />}
      onClick={() =>
        showToast({
          message: "Link copied",
          tone: "positive",
          key: "1",
        })
      }
    >
      Copy link
    </MenuItemLink>
  </MenuRenderer>
</Inline>`}],Accordion:[{description:"Large",code:`<Accordion>
  <AccordionItem value="item-1" label="Item 1">
    <Placeholder height={100} />
  </AccordionItem>
  <AccordionItem value="item-2" label="Item 2">
    <Placeholder height={100} />
  </AccordionItem>
  <AccordionItem value="item-3" label="Item 3">
    <Placeholder height={100} />
  </AccordionItem>
</Accordion>`},{description:"Large, without dividers",code:`<Accordion dividers={false}>
  <AccordionItem value="item-1" label="Item 1">
    <Placeholder height={100} />
  </AccordionItem>
  <AccordionItem value="item-2" label="Item 2">
    <Placeholder height={100} />
  </AccordionItem>
  <AccordionItem value="item-3" label="Item 3">
    <Placeholder height={100} />
  </AccordionItem>
</Accordion>`},{description:"Standard",code:`<Accordion size="standard">
  <AccordionItem value="item-1" label="Item 1">
    <Placeholder height={100} />
  </AccordionItem>
  <AccordionItem value="item-2" label="Item 2">
    <Placeholder height={100} />
  </AccordionItem>
  <AccordionItem value="item-3" label="Item 3">
    <Placeholder height={100} />
  </AccordionItem>
</Accordion>`},{description:"Standard, without dividers",code:`<Accordion size="standard" dividers={false}>
  <AccordionItem value="item-1" label="Item 1">
    <Placeholder height={100} />
  </AccordionItem>
  <AccordionItem value="item-2" label="Item 2">
    <Placeholder height={100} />
  </AccordionItem>
  <AccordionItem value="item-3" label="Item 3">
    <Placeholder height={100} />
  </AccordionItem>
</Accordion>`},{description:"Single open item",code:`<Accordion multiple={false}>
  <AccordionItem value="item-1" label="Item 1">
    <Placeholder height={100} />
  </AccordionItem>
  <AccordionItem value="item-2" label="Item 2">
    <Placeholder height={100} />
  </AccordionItem>
  <AccordionItem value="item-3" label="Item 3">
    <Placeholder height={100} />
  </AccordionItem>
</Accordion>`},{description:"Single open item with a default value",code:`<Accordion multiple={false} defaultValue="item-1">
  <AccordionItem value="item-1" label="Item 1">
    <Placeholder height={100} />
  </AccordionItem>
  <AccordionItem value="item-2" label="Item 2">
    <Placeholder height={100} />
  </AccordionItem>
  <AccordionItem value="item-3" label="Item 3">
    <Placeholder height={100} />
  </AccordionItem>
</Accordion>`}],Actions:[{description:"Standard size",code:`<Actions>
  <Button>Button 1</Button>
  <Button variant="transparent">Button 2</Button>
</Actions>`},{description:"Small size",code:`<Actions size="small">
  <Button>Button 1</Button>
  <Button>Button 2</Button>
  <Button variant="transparent">Button 3</Button>
</Actions>`}],Alert:[{description:"Critical",code:`<Alert tone="critical">
  <Text>Critical Alert</Text>
</Alert>`},{description:"Caution",code:`<Alert tone="caution">
  <Text>Caution Alert</Text>
</Alert>`},{description:"Positive",code:`<Alert tone="positive">
  <Text>Positive Alert</Text>
</Alert>`},{description:"Info",code:`<Alert tone="info">
  <Text>Info Alert</Text>
</Alert>`},{description:"Promote",code:`<Alert tone="promote">
  <Text>Promote Alert</Text>
</Alert>`},{description:"Dismissible alert",code:`<Alert onClose={() => {}} closeLabel="Close">
  <Text>Dismissible Alert</Text>
</Alert>`}],Autosuggest:[{description:"Standard",code:`<Autosuggest
  label="Fruit"
  suggestions={[{ text: "Apples" }, { text: "Bananas" }, { text: "Carrots" }]}
/>`},{description:"Grouped suggestions",code:`<Autosuggest
  label="I like to eat"
  suggestions={[
    {
      label: "Fruit",
      suggestions: [
        { text: "Apples" },
        { text: "Bananas" },
        { text: "Carrots" },
      ],
    },
    {
      label: "Vegetables",
      suggestions: [
        { text: "Broccoli" },
        { text: "Carrots" },
        { text: "Carrots" },
      ],
    },
  ]}
/>`},{description:"With mobile backdrop",code:`<Autosuggest
  showMobileBackdrop
  label="Fruit"
  suggestions={[{ text: "Apples" }, { text: "Bananas" }, { text: "Carrots" }]}
/>`},{description:"With error",code:`<Autosuggest
  label="I like to eat"
  tone="critical"
  message="You must make a selection"
  suggestions={[{ text: "Apples" }, { text: "Bananas" }, { text: "Carrots" }]}
/>`},{description:"With description",code:`<Autosuggest
  label="Fruit"
  description="Select your favourite fruit to eat from the available suggestions."
  suggestions={[{ text: "Apples" }, { text: "Bananas" }, { text: "Carrots" }]}
/>`},{description:"With icon",code:`<Autosuggest
  aria-label="Location"
  icon={<IconLocation />}
  placeholder="Enter a location"
  suggestions={[
    { text: "Adelaide" },
    { text: "Brisbane" },
    { text: "Darwin" },
    { text: "Hobart" },
    { text: "Melbourne" },
    { text: "Perth" },
    { text: "Sydney" },
  ]}
/>`}],Avatar:[{description:"Initials",code:'<Avatar name="Leia Organa" />'},{description:"Empty",code:"<Avatar />"},{description:"Image",code:'<Avatar name="Leia Organa" imageUrl="https://example.com/photo.jpg" />'},{description:"With name",code:`<Columns space="medium" alignY="center">
  <Column width="content">
    <Avatar name="Leia Organa" />
  </Column>
  <Column>
    <Stack space="xsmall">
      <Text>Leia Organa</Text>
      <Text size="small" tone="secondary">
        Product Designer
      </Text>
    </Stack>
  </Column>
</Columns>`},{description:"Sizes",code:`<Inline space="small" alignY="center">
  <Avatar name="Leia Organa" size="xsmall" />
  <Avatar name="Leia Organa" size="small" />
  <Avatar name="Leia Organa" size="standard" />
  <Avatar name="Leia Organa" size="large" />
  <Avatar name="Leia Organa" size="xlarge" />
  <Avatar name="Leia Organa" size="xxlarge" />
</Inline>`},{description:"Loading",code:'<Avatar name="Leia Organa" loading />'},{description:"Company",code:"<Avatar icon={<IconCompany />} />"},{description:"Add photo",code:`<Avatar
  icon={<IconPhotoAdd />}
  aria-label="Add photo"
  onClick={() => undefined}
/>`},{description:"With tooltip",code:`<TooltipRenderer tooltip={<Text>Leia Organa</Text>}>
  {({ triggerProps }) => (
    <Avatar name="Leia Organa" aria-label="Leia Organa" {...triggerProps} />
  )}
</TooltipRenderer>`}],Badge:[{description:"Info",code:'<Badge tone="info">Badge</Badge>'},{description:"Info (strong)",code:`<Badge tone="info" weight="strong">
  Badge
</Badge>`},{description:"Promote",code:'<Badge tone="promote">Badge</Badge>'},{description:"Promote (strong)",code:`<Badge tone="promote" weight="strong">
  Badge
</Badge>`},{description:"Positive",code:'<Badge tone="positive">Badge</Badge>'},{description:"Positive (strong)",code:`<Badge tone="positive" weight="strong">
  Badge
</Badge>`},{description:"Caution",code:'<Badge tone="caution">Badge</Badge>'},{description:"Caution (strong)",code:`<Badge tone="caution" weight="strong">
  Badge
</Badge>`},{description:"Critical",code:'<Badge tone="critical">Badge</Badge>'},{description:"Critical (strong)",code:`<Badge tone="critical" weight="strong">
  Badge
</Badge>`},{description:"Neutral",code:'<Badge tone="neutral">Badge</Badge>'},{description:"Neutral (strong)",code:`<Badge tone="neutral" weight="strong">
  Badge
</Badge>`},{description:"Multiple",code:`<Inline space="small">
  <Badge tone="info">Badge</Badge>
  <Badge tone="positive">Badge</Badge>
  <Badge tone="promote">Badge</Badge>
</Inline>`}],Bleed:[{description:"On all sides",code:`<Bleed space="gutter">
  <Placeholder height={80} />
</Bleed>`},{description:"Horizontally",code:`<Bleed horizontal="gutter">
  <Placeholder height={80} />
</Bleed>`},{description:"Vertically",code:`<Bleed vertical="gutter">
  <Placeholder height={80} />
</Bleed>`},{description:"To the top",code:`<Bleed top="gutter">
  <Placeholder height={80} />
</Bleed>`},{description:"To the bottom",code:`<Bleed bottom="gutter">
  <Placeholder height={80} />
</Bleed>`},{description:"To the left",code:`<Bleed left="gutter">
  <Placeholder height={80} />
</Bleed>`},{description:"To the right",code:`<Bleed right="gutter">
  <Placeholder height={80} />
</Bleed>`}],Button:[{description:"Solid",code:'<Button variant="solid">Button</Button>'},{description:"Ghost",code:'<Button variant="ghost">Button</Button>'},{description:"Soft",code:'<Button variant="soft">Button</Button>'},{description:"Transparent",code:'<Button variant="transparent">Button</Button>'},{description:"Critical Solid",code:`<Button tone="critical" variant="solid">
  Button
</Button>`},{description:"Critical Ghost",code:`<Button tone="critical" variant="ghost">
  Button
</Button>`},{description:"Critical Soft",code:`<Button tone="critical" variant="soft">
  Button
</Button>`},{description:"Critical Transparent",code:`<Button tone="critical" variant="transparent">
  Button
</Button>`},{description:"BrandAccent Solid",code:`<Button tone="brandAccent" variant="solid">
  Button
</Button>`},{description:"BrandAccent Ghost",code:`<Button tone="brandAccent" variant="ghost">
  Button
</Button>`},{description:"BrandAccent Soft",code:`<Button tone="brandAccent" variant="soft">
  Button
</Button>`},{description:"BrandAccent Transparent",code:`<Button tone="brandAccent" variant="transparent">
  Button
</Button>`},{description:"Neutral Solid",code:`<Button tone="neutral" variant="solid">
  Button
</Button>`},{description:"Neutral Ghost",code:`<Button tone="neutral" variant="ghost">
  Button
</Button>`},{description:"Neutral Soft",code:`<Button tone="neutral" variant="soft">
  Button
</Button>`},{description:"Neutral Transparent",code:`<Button tone="neutral" variant="transparent">
  Button
</Button>`},{description:"Small Solid",code:`<Button size="small" variant="solid">
  Button
</Button>`},{description:"Small Ghost",code:`<Button size="small" variant="ghost">
  Button
</Button>`},{description:"Small Soft",code:`<Button size="small" variant="soft">
  Button
</Button>`},{description:"Small Transparent",code:`<Button size="small" variant="transparent">
  Button
</Button>`}],ButtonIcon:[{description:"Soft",code:'<ButtonIcon variant="soft" icon={<IconBookmark />} label="Bookmark" />'},{description:"Solid",code:'<ButtonIcon variant="solid" icon={<IconBookmark />} label="Bookmark" />'},{description:"Transparent",code:'<ButtonIcon variant="transparent" icon={<IconHelp />} label="Help" />'},{description:"Small",code:'<ButtonIcon size="small" icon={<IconAdd />} label="Add" />'},{description:"Large",code:'<ButtonIcon size="large" icon={<IconAdd />} label="Add" />'},{description:"Form accent",code:'<ButtonIcon tone="formAccent" icon={<IconAdd />} label="Add" />'},{description:"Brand accent",code:'<ButtonIcon tone="brandAccent" icon={<IconAdd />} label="Add" />'}],Card:[{description:"With Heading",code:`<Card>
  <Stack space="large">
    <Heading level="4">Heading</Heading>
    <Text>Text</Text>
  </Stack>
</Card>`},{description:"With promote tone",code:`<Card tone="promote">
  <Stack space="large">
    <Placeholder height={200} />
  </Stack>
</Card>`},{description:"With formAccent tone",code:`<Card tone="formAccent">
  <Stack space="large">
    <Placeholder height={200} />
  </Stack>
</Card>`},{description:"With Overflow Menu",code:`<Card>
  <Stack space="large">
    <Spread space="small" alignY="center">
      <Heading level="4">Heading</Heading>
      <OverflowMenu label="Options">
        <MenuItem>Menu Item</MenuItem>
      </OverflowMenu>
    </Spread>
    <Text>Text</Text>
  </Stack>
</Card>`}],Checkbox:[{description:"Standard",code:'<Checkbox label="Label" />'},{description:"Small",code:'<Checkbox label="Label" size="small" />'},{description:"With a critical message",code:'<Checkbox label="Label" tone="critical" message="Critical message" />'},{description:"With a description",code:'<Checkbox label="Label" description="Description" />'},{description:"With a Badge",code:'<Checkbox label="Label" badge={<Badge weight="strong">Badge</Badge>} />'},{description:"With nested content",code:`<Checkbox label="Label">
  <Placeholder height={100} />
</Checkbox>`}],Columns:[{description:"2 Columns",code:`<Columns space="large">
  <Column>
    <Placeholder height={60} label="Column" />
  </Column>
  <Column>
    <Placeholder height={60} label="Column" />
  </Column>
</Columns>`},{description:"Responsive columns",code:`<Columns space="large" collapseBelow="tablet">
  <Column>
    <Placeholder height={60} label="Column" />
  </Column>
  <Column>
    <Placeholder height={60} label="Column" />
  </Column>
</Columns>`},{description:"Content width second column",code:`<Columns space="small">
  <Column>
    <Placeholder height={60} label="Column" />
  </Column>
  <Column width="content">
    <Placeholder height={60} label="Column" />
  </Column>
</Columns>`},{description:"Split View",code:`<Columns space="xlarge" collapseBelow="tablet">
  <Column width="2/5">
    <Placeholder height={400} label="List" />
  </Column>
  <Column>
    <Placeholder height={100} label="Detail" />
  </Column>
</Columns>`},{description:"Main Content With Sidebar",code:`<Columns space="xlarge" collapseBelow="tablet">
  <Column width="2/3">
    <Placeholder height={400} label="Main" />
  </Column>
  <Column>
    <Placeholder height={100} label="Sidebar" />
  </Column>
</Columns>`}],ContentBlock:[{description:"Standard",code:`<ContentBlock>
  <Placeholder height={100} />
</ContentBlock>`},{description:"Xsmall",code:`<ContentBlock width="xsmall">
  <Placeholder height={100} />
</ContentBlock>`},{description:"Small",code:`<ContentBlock width="small">
  <Placeholder height={100} />
</ContentBlock>`},{description:"Large",code:`<ContentBlock width="large">
  <Placeholder height={100} />
</ContentBlock>`},{description:"Left aligned",code:`<ContentBlock width="small" align="left">
  <Placeholder height={100} />
</ContentBlock>`}],Dialog:[{description:"Standard",code:`<Dialog title="Dialog Heading" open={true}>
  <Placeholder width={250} height={100} />
</Dialog>`},{description:"With illustration",code:`<Dialog
  title="Illustrated Dialog"
  open={true}
  illustration={
    <Box style={{ height: 100, width: 100 }}>
      <IconMail size="fill" />
    </Box>
  }
>
  <Stack space="xlarge" align="center">
    <Placeholder width="100%" height={100} />
    <Inline space="small">
      <Button>Got it</Button>
      <Button variant="transparent">Cancel</Button>
    </Inline>
  </Stack>
</Dialog>`},{description:"Xsmall",code:`<Dialog title="Dialog Heading" width="xsmall" open={true}>
  <Placeholder width="100%" height={100} />
</Dialog>`},{description:"Small",code:`<Dialog title="Dialog Heading" width="small" open={true}>
  <Placeholder width="100%" height={100} />
</Dialog>`},{description:"Medium",code:`<Dialog title="Dialog Heading" width="medium" open={true}>
  <Placeholder width="100%" height={100} />
</Dialog>`},{description:"Large",code:`<Dialog title="Dialog Heading" width="large" open={true}>
  <Placeholder width="100%" height={100} />
</Dialog>`}],Disclosure:[{description:"Standard",code:`<Disclosure expandLabel="Show" collapseLabel="Hide">
  <Text>Content</Text>
</Disclosure>`}],Divider:[{description:"Regular",code:"<Divider />"},{description:"Strong",code:'<Divider weight="strong" />'}],Drawer:[{description:"Default",code:`<Drawer title="Drawer Heading" open={true}>
  <Placeholder width="100%" height={100} />
</Drawer>`},{description:"Small",code:`<Drawer title="Drawer Heading" width="small" open={true}>
  <Placeholder width="100%" height={100} />
</Drawer>`},{description:"Medium",code:`<Drawer title="Drawer Heading" width="medium" open={true}>
  <Placeholder width="100%" height={100} />
</Drawer>`},{description:"Large",code:`<Drawer title="Drawer Heading" width="large" open={true}>
  <Placeholder width="100%" height={100} />
</Drawer>`}],Dropdown:[{description:"Standard",code:`<Dropdown label="Label" placeholder="Please select">
  <option>Option 1</option>
  <option>Option 2</option>
  <option>Option 3</option>
</Dropdown>`},{description:"With option groups",code:`<Dropdown label="Label" placeholder="Please select">
  <optgroup label="Group 1">
    <option>Option 1</option>
    <option>Option 2</option>
    <option>Option 3</option>
  </optgroup>
  <optgroup label="Group 2">
    <option>Option A</option>
    <option>Option B</option>
    <option>Option C</option>
  </optgroup>
</Dropdown>`},{description:"With additional labels",code:`<Dropdown
  label="Label"
  placeholder="Please select"
  secondaryLabel="optional"
  tertiaryLabel={
    <TextLink href="#" icon={<IconHelp />}>
      Help
    </TextLink>
  }
>
  <option>Option 1</option>
  <option>Option 2</option>
</Dropdown>`},{description:"With a description",code:`<Dropdown
  label="Label"
  placeholder="Please select"
  description="Extra information about the field"
>
  <option>Option 1</option>
  <option>Option 2</option>
  <option>Option 3</option>
</Dropdown>`},{description:"With an icon",code:`<Dropdown label="Label" placeholder="Please select" icon={<IconLocation />}>
  <option>Option 1</option>
  <option>Option 2</option>
  <option>Option 3</option>
</Dropdown>`},{description:"With a critical message",code:`<Dropdown
  label="Label"
  placeholder="Please select"
  tone="critical"
  message="Critical message"
>
  <option>Option 1</option>
  <option>Option 2</option>
  <option>Option 3</option>
</Dropdown>`},{description:"With a positive message",code:`<Dropdown
  label="Label"
  placeholder="Please select"
  tone="positive"
  message="Positive message"
>
  <option>Option 1</option>
  <option>Option 2</option>
  <option>Option 3</option>
</Dropdown>`}],FieldLabel:[{description:"Standard",code:'<FieldLabel label="Label" />'},{description:"Standard with secondary label",code:'<FieldLabel label="Label" secondaryLabel="Optional" />'},{description:"Standard with tertiary label",code:`<FieldLabel
  label="Label"
  secondaryLabel="Optional"
  tertiaryLabel={
    <TextLink href="#" icon={<IconHelp />}>
      Help
    </TextLink>
  }
/>`}],FieldMessage:[{description:"Standard",code:'<FieldMessage message="This is a message" />'},{description:"Positive",code:'<FieldMessage tone="positive" message="This is a positive message" />'},{description:"Critical",code:'<FieldMessage tone="critical" message="This is a critical message" />'},{description:"Secondary message",code:`<FieldMessage
  message="This is a message"
  secondaryMessage={
    <Text size="small" tone="secondary">
      Secondary
    </Text>
  }
/>`}],Heading:[{description:"Level 1",code:'<Heading level="1">Heading</Heading>'},{description:"Level 1 (Weak)",code:`<Heading level="1" weight="weak">
  Heading
</Heading>`},{description:"Level 1 (centered)",code:`<Heading level="1" align="center">
  Heading
</Heading>`},{description:"Level 2",code:'<Heading level="2">Heading</Heading>'},{description:"Level 2 (Weak)",code:`<Heading level="2" weight="weak">
  Heading
</Heading>`},{description:"Level 3",code:'<Heading level="3">Heading</Heading>'},{description:"Level 3 (Weak)",code:`<Heading level="3" weight="weak">
  Heading
</Heading>`},{description:"Level 4",code:'<Heading level="4">Heading</Heading>'},{description:"Level 4 (Weak)",code:`<Heading level="4" weight="weak">
  Heading
</Heading>`}],Inline:[{description:"Xsmall space",code:`<Inline space="xsmall">
  <Placeholder width={48} height={48} />
  <Placeholder width={48} height={48} />
  <Placeholder width={48} height={48} />
</Inline>`},{description:"Vertically centered",code:`<Inline space="small" alignY="center">
  <Placeholder width={48} height={48} />
  <Placeholder width={48} height={48} />
  <Placeholder width={48} height={48} />
</Inline>`},{description:"Responsive space",code:`<Inline space={{ mobile: "small", tablet: "large" }}>
  <Placeholder width={48} height={48} />
  <Placeholder width={48} height={48} />
  <Placeholder width={48} height={48} />
</Inline>`},{description:"No wrap",code:`<Inline space="small" noWrap>
  <Placeholder width={48} height={48} />
  <Placeholder width={48} height={48} />
  <Placeholder width={48} height={48} />
</Inline>`}],List:[{description:"XSmall Space",code:`<List space="xsmall">
  <Text>Text</Text>
  <Text>Text</Text>
  <Text>Text</Text>
</List>`},{description:"Small Space",code:`<List space="small">
  <Text>Text</Text>
  <Text>Text</Text>
  <Text>Text</Text>
</List>`},{description:"Medium Space",code:`<List space="medium">
  <Text>Text</Text>
  <Text>Text</Text>
  <Text>Text</Text>
</List>`},{description:"Secondary",code:`<List space="medium" tone="secondary">
  <Text>Text</Text>
  <Text>Text</Text>
  <Text>Text</Text>
</List>`},{description:"Numbered",code:`<List space="medium" type="number">
  <Text>Text</Text>
  <Text>Text</Text>
  <Text>Text</Text>
</List>`},{description:"Alpha",code:`<List space="medium" type="alpha">
  <Text>Text</Text>
  <Text>Text</Text>
  <Text>Text</Text>
</List>`},{description:"Roman",code:`<List space="medium" type="roman">
  <Text>Text</Text>
  <Text>Text</Text>
  <Text>Text</Text>
</List>`},{description:"Icon",code:`<List space="medium" type="icon" icon={<IconTick tone="positive" />}>
  <Text>Text</Text>
  <Text>Text</Text>
  <Text>Text</Text>
</List>`}],Loader:[{description:"Standard",code:"<Loader />"}],MenuRenderer:[{description:"Standard",code:`<MenuRenderer
  offsetSpace="small"
  trigger={(triggerProps, { open }) => (
    <Box userSelect="none" cursor="pointer" {...triggerProps}>
      <Text>
        Menu <IconChevron direction={open ? "up" : "down"} alignY="lowercase" />
      </Text>
    </Box>
  )}
>
  <MenuItem onClick={() => {}}>Button</MenuItem>
  <MenuItemLink href="#">Link</MenuItemLink>
</MenuRenderer>`},{description:"Small",code:`<MenuRenderer
  size="small"
  offsetSpace="xsmall"
  trigger={(triggerProps, { open }) => (
    <Box userSelect="none" cursor="pointer" {...triggerProps}>
      <Text size="small">
        Menu <IconChevron direction={open ? "up" : "down"} alignY="lowercase" />
      </Text>
    </Box>
  )}
>
  <MenuItem onClick={() => {}}>Button</MenuItem>
  <MenuItemLink href="#">Link</MenuItemLink>
</MenuRenderer>`},{description:"With ButtonIcon",code:`<MenuRenderer
  offsetSpace="small"
  trigger={(triggerProps) => (
    <ButtonIcon icon={<IconEdit />} label="Menu" {...triggerProps} />
  )}
>
  <MenuItem onClick={() => {}}>Button</MenuItem>
  <MenuItemLink href="#">Link</MenuItemLink>
</MenuRenderer>`},{description:"Small with ButtonIcon",code:`<MenuRenderer
  size="small"
  offsetSpace="xxsmall"
  trigger={(triggerProps) => (
    <Box userSelect="none" cursor="pointer" {...triggerProps}>
      <ButtonIcon size="small" icon={<IconEdit />} label="Menu" />
    </Box>
  )}
>
  <MenuItem onClick={() => {}}>Button</MenuItem>
  <MenuItemLink href="#">Link</MenuItemLink>
</MenuRenderer>`},{description:"With Placeholder",code:`<MenuRenderer
  offsetSpace="small"
  trigger={(triggerProps) => (
    <Box userSelect="none" cursor="pointer" {...triggerProps}>
      <Placeholder height={50} label="Menu Trigger" />
    </Box>
  )}
>
  <MenuItem onClick={() => {}}>Button</MenuItem>
  <MenuItemLink href="#">Link</MenuItemLink>
</MenuRenderer>`}],MonthPicker:[{description:"Standard",code:'<MonthPicker label="Month" />'},{description:"With additional labels",code:`<MonthPicker
  label="Label"
  secondaryLabel="optional"
  tertiaryLabel={
    <TextLink href="#" icon={<IconHelp />}>
      Help
    </TextLink>
  }
/>`},{description:"With a description",code:'<MonthPicker label="Label" description="More detailed description of field." />'},{description:"With a critical message",code:'<MonthPicker label="Month" tone="critical" message="Critical message" />'},{description:"With a positive message",code:'<MonthPicker label="Month" tone="positive" message="Positive message" />'},{description:"With a neutral message",code:'<MonthPicker label="Month" tone="neutral" message="Neutral message" />'},{description:"With custom months and years",code:`<MonthPicker
  label="Started"
  monthLabel="MM"
  yearLabel="YYYY"
  monthNames={[
    "01",
    "02",
    "03",
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "10",
    "11",
    "12",
  ]}
/>`}],Notice:[{description:"Critical",code:`<Notice tone="critical">
  <Text>Critical Notice</Text>
</Notice>`},{description:"Positive",code:`<Notice tone="positive">
  <Text>Positive Notice</Text>
</Notice>`},{description:"Info",code:`<Notice tone="info">
  <Text>Info Notice</Text>
</Notice>`},{description:"Promote",code:`<Notice tone="promote">
  <Text>Promote Notice</Text>
</Notice>`}],OverflowMenu:[{description:"Standard",code:`<OverflowMenu label="Options">
  <MenuItem>Option</MenuItem>
  <MenuItem>Option</MenuItem>
</OverflowMenu>`},{description:"Small",code:`<OverflowMenu size="small" label="Options">
  <MenuItem>Option</MenuItem>
  <MenuItem>Option</MenuItem>
</OverflowMenu>`}],Page:[{description:"Default",code:`<Page footer={<PlaceholderFooter />}>
  <PlaceholderHeader />
</Page>`},{description:"Footer below fold",code:`<Page footer={<PlaceholderFooter />} footerPosition="belowFold">
  <PlaceholderHeader />
</Page>`}],PageBlock:[{description:"Small",code:`<PageBlock width="small">
  <Placeholder height={100} />
</PageBlock>`},{description:"Medium",code:`<PageBlock width="medium">
  <Placeholder height={100} />
</PageBlock>`},{description:"Large",code:`<PageBlock width="large">
  <Placeholder height={100} />
</PageBlock>`},{description:"Full",code:`<PageBlock width="full">
  <Placeholder height={100} />
</PageBlock>`}],Pagination:[{description:"Standard",code:"<Pagination />"}],PasswordField:[{description:"Standard",code:'<PasswordField label="Password" />'},{description:"With additional labels",code:`<PasswordField
  label="Password"
  secondaryLabel="optional"
  tertiaryLabel={<TextLink href="#">Forgot password?</TextLink>}
/>`},{description:"With a description",code:`<PasswordField
  label="Label"
  description="More detailed description of field."
/>`},{description:"With a critical message",code:'<PasswordField label="Label" tone="critical" message="Critical message" />'},{description:"With a positive message",code:'<PasswordField label="Label" tone="positive" message="Positive message" />'},{description:"With a neutral message",code:'<PasswordField label="Label" tone="neutral" message="Neutral message" />'}],RadioGroup:[{description:"Standard",code:`<RadioGroup label="Label">
  <RadioItem label="One" value="1" />
  <RadioItem label="Two" value="2" />
</RadioGroup>`},{description:"With a critical message",code:`<RadioGroup label="Label" tone="critical" message="Critical message">
  <RadioItem label="One" value="1" />
  <RadioItem label="Two" value="2" />
</RadioGroup>`},{description:"With a description",code:`<RadioGroup label="Label" description="More details about options">
  <RadioItem label="One" value="1" />
  <RadioItem label="Two" value="2" />
</RadioGroup>`},{description:"With item-level descriptions",code:`<RadioGroup label="Label">
  <RadioItem label="One" value="1" description="Description for item 1" />
  <RadioItem label="Two" value="2" description="Description for item 2" />
</RadioGroup>`},{description:"With a Badge",code:`<RadioGroup label="Label">
  <RadioItem label="One" value="1" />
  <RadioItem
    label="Two"
    value="2"
    badge={
      <Badge tone="positive" weight="strong">
        Badge
      </Badge>
    }
  />
</RadioGroup>`},{description:"Small",code:`<RadioGroup label="Label" size="small">
  <RadioItem label="One" value="1" />
  <RadioItem label="Two" value="2" />
</RadioGroup>`},{description:"With nested content",code:`<RadioGroup label="Label">
  <RadioItem label="One" value="1" />
  <RadioItem label="Two" value="2">
    <Placeholder height={100} />
  </RadioItem>
</RadioGroup>`}],Rating:[{description:"Standard",code:"<Rating rating={3} />"},{description:"Large",code:'<Rating rating={3.7} size="large" />'},{description:"Variant: starsOnly",code:'<Rating rating={4.2} variant="starsOnly" />'},{description:"Variant: minimal",code:'<Rating rating={3.7} variant="minimal" />'}],ScrollContainer:[{description:"Horizontal",code:`<Box maxWidth="xsmall">
  <ScrollContainer>
    <Inline space="small" noWrap>
      <Placeholder width={120} height={80} />
      <Placeholder width={120} height={80} />
      <Placeholder width={120} height={80} />
      <Placeholder width={120} height={80} />
    </Inline>
  </ScrollContainer>
</Box>`},{description:"Vertical",code:`<Box style={{ height: 200 }}>
  <ScrollContainer direction="vertical">
    <Stack space="small">
      <Placeholder height={48} />
      <Placeholder height={48} />
      <Placeholder height={48} />
      <Placeholder height={48} />
    </Stack>
  </ScrollContainer>
</Box>`},{description:"Both directions",code:`<Box maxWidth="xsmall" style={{ height: 200 }}>
  <ScrollContainer direction="all">
    <Box style={{ width: 640 }}>
      <Stack space="small">
        <Placeholder height={48} />
        <Placeholder height={48} />
        <Placeholder height={48} />
        <Placeholder height={48} />
      </Stack>
    </Box>
  </ScrollContainer>
</Box>`}],Secondary:[{description:"Standard",code:"<Secondary>Secondary</Secondary>"}],Spread:[{description:"Horizontal direction",code:`<Spread space="small" alignY="center">
  <Placeholder height={60} width={50} />
  <Placeholder height={60} width={80} />
</Spread>`},{description:"Vertical direction",code:`<Spread space="small" direction="vertical">
  <Placeholder height={60} />
  <Placeholder height={30} />
</Spread>`},{description:"Heading and action",code:`<Spread space="small" alignY="center">
  <Heading level="4">Heading</Heading>
  <OverflowMenu label="Options">
    <MenuItem>First</MenuItem>
    <MenuItem>Second</MenuItem>
  </OverflowMenu>
</Spread>`},{description:"Content stack and date stamp",code:`<Spread space="large" direction="vertical">
  <Stack space="small">
    <Heading level="4">Heading</Heading>
    <Text>Text</Text>
  </Stack>
  <Text size="small" tone="secondary">
    Date
  </Text>
</Spread>`}],Stack:[{description:"Small content",code:`<Stack space="xsmall">
  <Text size="small">Small Text</Text>
  <Text size="small">Small Text</Text>
</Stack>`},{description:"Standard content",code:`<Stack space="small">
  <Text>Standard Text</Text>
  <Text>Standard Text</Text>
</Stack>`},{description:"Titled content",code:`<Stack space="small">
  <Heading level="4">Heading</Heading>
  <Text>Standard Text</Text>
</Stack>`},{description:"Content groups",code:`<Stack space="medium">
  <Heading level="4">Heading</Heading>
  <Text>Standard Text</Text>
</Stack>`},{description:"Content groups (loose)",code:`<Stack space="large">
  <Heading level="3">Heading</Heading>
  <Text>Standard Text</Text>
</Stack>`},{description:"Section groups",code:`<Stack space="large">
  <Placeholder height={40} />
  <Placeholder height={40} />
</Stack>`},{description:"Section groups (loose)",code:`<Stack space="xlarge">
  <Placeholder height={40} />
  <Placeholder height={40} />
</Stack>`},{description:"Page sections",code:`<Stack space="xxlarge">
  <Placeholder height={100} />
  <Placeholder height={100} />
</Stack>`},{description:"Page sections (loose)",code:`<Stack space="xxxlarge">
  <Placeholder height={100} />
  <Placeholder height={100} />
</Stack>`}],Stepper:[{description:"Default",code:`<Stepper label="Linear steps" progress={3}>
  <Step>1. First step</Step>
  <Step>2. Second step</Step>
  <Step>3. Third step</Step>
  <Step>4. Forth step</Step>
</Stepper>`},{description:"Non-linear",code:`<Stepper mode="non-linear" label="Non-linear steps" activeStep={2}>
  <Step>1. First step</Step>
  <Step>2. Second step</Step>
  <Step>3. Third step</Step>
  <Step complete>4. Forth step</Step>
</Stepper>`},{description:"Neutral",code:`<Stepper label="Linear steps" tone="neutral" progress={3}>
  <Step>1. First step</Step>
  <Step>2. Second step</Step>
  <Step>3. Third step</Step>
  <Step>4. Forth step</Step>
</Stepper>`},{description:"Left aligned",code:`<Stepper label="Linear steps" align="left" progress={3}>
  <Step>1. First step</Step>
  <Step>2. Second step</Step>
  <Step>3. Third step</Step>
  <Step>4. Forth step</Step>
</Stepper>`}],Strong:[{description:"Standard",code:"<Strong>Strong text</Strong>"}],Table:[{description:"Basic",code:`<Table label="Basic table example">
  <TableHeader>
    <TableRow>
      <TableHeaderCell>
        <Text>Lorem</Text>
      </TableHeaderCell>
      <TableHeaderCell>
        <Text>Ipsum</Text>
      </TableHeaderCell>
      <TableHeaderCell>
        <Text>Dolor</Text>
      </TableHeaderCell>
    </TableRow>
  </TableHeader>
  <TableBody>
    {[
      {
        column1: "Sit",
        column2: "Amet",
        column3: "Consectetur",
      },
      {
        column1: "Adipiscing",
        column2: "Elit",
        column3: "Praesent",
      },
      {
        column1: "Semper",
        column2: "Interdum",
        column3: "Viverra",
      },
    ].map((row) => (
      <TableRow key={row.column1}>
        <TableCell>
          <Text>{row.column1}</Text>
        </TableCell>
        <TableCell>
          <Text>{row.column2}</Text>
        </TableCell>
        <TableCell>
          <Text>{row.column3}</Text>
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>`},{description:"With status and actions columns",code:`<Table label="Status and actions example">
  <TableHeader>
    <TableRow>
      <TableHeaderCell width="content">
        <Text>Status</Text>
      </TableHeaderCell>
      <TableHeaderCell>
        <Text>Data</Text>
      </TableHeaderCell>
      <TableHeaderCell>
        <Text>Data</Text>
      </TableHeaderCell>
      <TableHeaderCell>
        <Text>Data</Text>
      </TableHeaderCell>
      <TableHeaderCell width="content" align="right">
        <Text>Actions</Text>
      </TableHeaderCell>
    </TableRow>
  </TableHeader>
  <TableBody>
    {[
      {
        status: "Lorem",
        column1: "Sit",
        column2: "Amet",
        column3: "Consectetur",
      },
      {
        status: "Ipsum",
        column1: "Adipiscing",
        column2: "Elit",
        column3: "Praesent",
      },
      {
        status: "Dolor",
        column1: "Semper",
        column2: "Interdum",
        column3: "Viverra",
      },
    ].map((row) => (
      <TableRow key={row.column1}>
        <TableCell width="content">
          <Badge>{row.status}</Badge>
        </TableCell>
        <TableCell>
          <Text>{row.column1}</Text>
        </TableCell>
        <TableCell>
          <Text>{row.column2}</Text>
        </TableCell>
        <TableCell>
          <Text>{row.column3}</Text>
        </TableCell>
        <TableCell width="content" align="right">
          <OverflowMenu size="small" label="Options">
            <MenuItem>Option</MenuItem>
            <MenuItem>Option</MenuItem>
          </OverflowMenu>
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>`},{description:"With multi-line cell data and actions",code:`<Table label="Multi-line cell data example">
  <TableHeader>
    <TableRow>
      <TableHeaderCell>
        <Text>Data</Text>
      </TableHeaderCell>
      <TableHeaderCell>
        <Text>Data</Text>
      </TableHeaderCell>
      <TableHeaderCell width="content" align="right">
        <Text>Actions</Text>
      </TableHeaderCell>
    </TableRow>
  </TableHeader>
  <TableBody>
    {[
      {
        line1: "Sit",
        line2: "Amet",
        column2: "Consectetur",
      },
      {
        line1: "Adipiscing",
        line2: "Elit",
        column2: "Praesent",
      },
      {
        line1: "Semper",
        line2: "Interdum",
        column2: "Viverra",
      },
    ].map((row) => (
      <TableRow key={row.line1}>
        <TableCell>
          <Stack space="xsmall">
            <Text>{row.line1}</Text>
            <Text>{row.line2}</Text>
          </Stack>
        </TableCell>
        <TableCell>
          <Text>{row.column2}</Text>
        </TableCell>
        <TableCell width="content" align="right">
          <OverflowMenu size="small" label="Options">
            <MenuItem>Option</MenuItem>
            <MenuItem>Option</MenuItem>
          </OverflowMenu>
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>`}],Tabs:[{description:"With full divider",code:`<TabsProvider>
  <Stack space="medium">
    <Tabs divider="full">
      <Tab>First Tab</Tab>
      <Tab badge={<Badge tone="positive">Badge</Badge>}>Second Tab</Tab>
    </Tabs>
    <TabPanels>
      <TabPanel>
        <Placeholder label="First" height={200} />
      </TabPanel>
      <TabPanel>
        <Placeholder label="Second" height={200} />
      </TabPanel>
    </TabPanels>
  </Stack>
</TabsProvider>`},{description:"With no divider",code:`<TabsProvider>
  <Stack space="medium">
    <Tabs divider="none">
      <Tab>First Tab</Tab>
      <Tab badge={<Badge tone="positive">Badge</Badge>}>Second Tab</Tab>
    </Tabs>
    <TabPanels>
      <TabPanel>
        <Placeholder label="First" height={200} />
      </TabPanel>
      <TabPanel>
        <Placeholder label="Second" height={200} />
      </TabPanel>
    </TabPanels>
  </Stack>
</TabsProvider>`},{description:"With a badge",code:`<TabsProvider>
  <Stack space="medium">
    <Tabs>
      <Tab>First Tab</Tab>
      <Tab badge={<Badge tone="positive">Badge</Badge>}>Second Tab</Tab>
    </Tabs>
    <TabPanels>
      <TabPanel>
        <Placeholder label="First" height={200} />
      </TabPanel>
      <TabPanel>
        <Placeholder label="Second" height={200} />
      </TabPanel>
    </TabPanels>
  </Stack>
</TabsProvider>`},{description:"With an icon",code:`<TabsProvider>
  <Stack space="medium">
    <Tabs>
      <Tab icon={<IconHome />}>First Tab</Tab>
      <Tab>Second Tab</Tab>
    </Tabs>
    <TabPanels>
      <TabPanel>
        <Placeholder label="First" height={200} />
      </TabPanel>
      <TabPanel>
        <Placeholder label="Second" height={200} />
      </TabPanel>
    </TabPanels>
  </Stack>
</TabsProvider>`},{description:"Align center",code:`<TabsProvider>
  <Stack space="medium">
    <Tabs align="center">
      <Tab>First Tab</Tab>
      <Tab>Second Tab</Tab>
    </Tabs>
    <TabPanels>
      <TabPanel>
        <Placeholder label="First" height={200} />
      </TabPanel>
      <TabPanel>
        <Placeholder label="Second" height={200} />
      </TabPanel>
    </TabPanels>
  </Stack>
</TabsProvider>`},{description:"Size small",code:`<TabsProvider>
  <Stack space="medium">
    <Tabs size="small">
      <Tab>First Tab</Tab>
      <Tab>Second Tab</Tab>
    </Tabs>
    <TabPanels>
      <TabPanel>
        <Placeholder label="First" height={200} />
      </TabPanel>
      <TabPanel>
        <Placeholder label="Second" height={200} />
      </TabPanel>
    </TabPanels>
  </Stack>
</TabsProvider>`}],Tag:[{description:"Standard",code:`<Inline space="small">
  <Tag>Tag</Tag>
  <Tag>Tag</Tag>
  <Tag>Tag</Tag>
</Inline>`},{description:"Small",code:`<Inline space="xsmall">
  <Tag size="small">Tag</Tag>
  <Tag size="small">Tag</Tag>
  <Tag size="small">Tag</Tag>
</Inline>`},{description:"Clearable",code:`<Inline space="small">
  <Tag onClear={() => {}} clearLabel="Clear">
    Tag
  </Tag>
  <Tag onClear={() => {}} clearLabel="Clear">
    Tag
  </Tag>
  <Tag onClear={() => {}} clearLabel="Clear">
    Tag
  </Tag>
</Inline>`},{description:"Addable",code:`<Inline space="small">
  <Tag onAdd={() => {}} addLabel="Add">
    Tag
  </Tag>
  <Tag onAdd={() => {}} addLabel="Add">
    Tag
  </Tag>
  <Tag onAdd={() => {}} addLabel="Add">
    Tag
  </Tag>
</Inline>`},{description:"Toggleable",code:`<Inline space="small">
  <Tag onToggle={() => {}} toggleLabel="Select" pressed={false}>
    Tag
  </Tag>
  <Tag onToggle={() => {}} toggleLabel="Deselect" pressed={true}>
    Tag
  </Tag>
  <Tag onToggle={() => {}} toggleLabel="Select" pressed={false}>
    Tag
  </Tag>
</Inline>`},{description:"With icon",code:`<Inline space="small">
  <Tag icon={<IconTag />}>Tag</Tag>
  <Tag icon={<IconTag />}>Tag</Tag>
  <Tag icon={<IconTag />}>Tag</Tag>
</Inline>`}],Text:[{description:"Standard",code:"<Text>Standard text</Text>"},{description:"Large",code:'<Text size="large">Large text</Text>'},{description:"Small",code:'<Text size="small">Small text</Text>'},{description:"Xsmall",code:'<Text size="xsmall">Xsmall text</Text>'},{description:"Tone (critical)",code:'<Text tone="critical">Critical text</Text>'},{description:"Tone (positive)",code:'<Text tone="positive">Positive text</Text>'},{description:"Tone (secondary)",code:'<Text tone="secondary">Secondary text</Text>'},{description:"Weight (strong)",code:'<Text weight="strong">Strong text</Text>'},{description:"Weight (medium)",code:'<Text weight="medium">Medium text</Text>'}],TextDropdown:[{description:"Standard",code:`<Text>
  <TextDropdown
    label="Label"
    value="Option 1"
    options={["Option 1", "Option 2", "Option 3"]}
  />
</Text>`},{description:"Emphasised within a sentence",code:`<Text>
  Sort by{" "}
  <Strong>
    <TextDropdown label="Sort by" options={["Relevance", "Date", "Keyword"]} />
  </Strong>
</Text>`},{description:"Within a heading",code:`<Heading level="2">
  Heading with{" "}
  <TextDropdown
    label="Options"
    options={["Option 1", "Option 2", "Option 3"]}
  />
</Heading>`}],TextField:[{description:"Standard",code:'<TextField label="Label" />'},{description:"With additional labels",code:`<TextField
  label="Label"
  secondaryLabel="optional"
  tertiaryLabel={
    <TextLink href="#" icon={<IconHelp />}>
      Help
    </TextLink>
  }
/>`},{description:"With a description",code:'<TextField label="Label" description="More detailed description of field." />'},{description:"With an icon",code:'<TextField label="Label" icon={<IconSearch />} placeholder="Search" />'},{description:"With a prefix",code:'<TextField label="Label" prefix="Prefix" placeholder="Search" />'},{description:"With a critical message",code:'<TextField label="Label" tone="critical" message="Critical message" />'},{description:"With a positive message",code:'<TextField label="Label" tone="positive" message="Positive message" />'},{description:"With a neutral message",code:'<TextField label="Label" tone="neutral" message="Neutral message" />'}],TextLink:[{description:"Inline link",code:`<Text>
  <TextLink href="#">Link text</TextLink>
</Text>`},{description:"Large hit area",code:`<Text>
  <TextLink href="#" hitArea="large">
    Large hit area
  </TextLink>
</Text>`},{description:"Visited",code:`<Text>
  <TextLink href="" showVisited>
    Visited link
  </TextLink>
</Text>`}],Textarea:[{description:"Standard",code:'<Textarea label="Label" />'},{description:"With additional labels",code:`<Textarea
  label="Label"
  secondaryLabel="optional"
  tertiaryLabel={
    <TextLink href="#" icon={<IconHelp />}>
      Help
    </TextLink>
  }
/>`},{description:"With a description",code:'<Textarea label="Label" description="More detailed description of field." />'},{description:"With a critical message",code:'<Textarea label="Label" tone="critical" message="Critical message" />'},{description:"With a positive message",code:'<Textarea label="Label" tone="positive" message="Positive message" />'},{description:"With a neutral message",code:'<Textarea label="Label" tone="neutral" message="Neutral message" />'},{description:"With fixed height of 5 lines",code:'<Textarea label="Label" grow={false} lines={5} />'},{description:"With dynamic height, limited to 7 lines",code:'<Textarea label="Label" grow={true} lineLimit={7} />'},{description:"With character limit",code:`<Textarea
  label="Label"
  description="Character limit of 100"
  characterLimit={100}
/>`},{description:"With a highlighted range",code:`<Textarea
  label="Label"
  description="Characters 11-20 are highlighted"
  tone="critical"
  message="Critical message"
  highlightRanges={[{ start: 11, end: 20 }]}
/>`}],Tiles:[{description:"2 columns",code:`<Tiles space="small" columns={2}>
  <Placeholder height={48} />
  <Placeholder height={48} />
  <Placeholder height={48} />
  <Placeholder height={48} />
  <Placeholder height={48} />
</Tiles>`},{description:"Responsive columns",code:`<Tiles space="small" columns={{ mobile: 2, tablet: 4 }}>
  <Placeholder height={48} />
  <Placeholder height={48} />
  <Placeholder height={48} />
  <Placeholder height={48} />
  <Placeholder height={48} />
  <Placeholder height={48} />
</Tiles>`}],Toggle:[{description:"Standard",code:'<Toggle label="Label" />'},{description:"Small",code:'<Toggle label="Label" size="small" />'},{description:"Right aligned",code:'<Toggle label="Label" align="right" />'},{description:"Justified",code:'<Toggle label="Label" align="justify" />'},{description:"Trailing toggle position",code:'<Toggle label="Label" togglePosition="trailing" />'}],TooltipRenderer:[{description:"Standard",code:`<TooltipRenderer tooltip={<Text>This is a tooltip!</Text>}>
  {({ triggerProps }) => (
    <Box {...triggerProps}>
      <Placeholder label="Tooltip trigger" height={100} />
    </Box>
  )}
</TooltipRenderer>`}]};for(let[e,n]of Object.entries(i))for(let t of n)o.push({...t,name:"name"in t?t.name:e,group:"group"in t?t.group:"Components"});o.sort((e,n)=>{let t=a.indexOf(e.group),o=a.indexOf(n.group);return(t===-1?4:t)-(o===-1?4:o)})}},e=>{var n=n=>e(n);e.O(0,[544,784,586,797,875,782],()=>n(2664)),e.O()}]);