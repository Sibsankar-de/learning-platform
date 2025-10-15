"use client"

import clsx from "clsx";
import Image from "next/image";
import { useContext, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FaPlus } from "react-icons/fa";
import { ContentCard } from "@/components/ContentCard";
import { CirclePlay, Clock, Dot, Plus, StepForward } from "lucide-react";
import Toggle from "@/components/ui/toggle";
import AuthContext from "@/contexts/authcontext";
import { useEffect } from "react";
import axios from "axios";
import { Loader } from "@/components/ui/loader";
import { useRouter } from "next/navigation";
import { HomeAuthRoute } from "@/components/RouteMiddlewares";


const courseNavOpts = [
  {
    key: "ongoing",
    value: "Ongoing"
  },
  {
    key: "completed",
    value: "Completed"
  }
]


export default function Home() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>("ongoing");
  //greeting update
  const [greeting, setGreeting] = useState("");
  const [greetingMessage, setGreetingMessage] = useState("");

  // user context
  const { user, isAuthenticated } = useContext(AuthContext)!;

  // Setting Greetings
  useEffect(() => {
    const hours = new Date().getHours();

    if (hours >= 5 && hours < 12) {
      setGreeting("Good Morning , ");
      setGreetingMessage("Let’s make today count!");
    } else if (hours >= 12 && hours < 18) {
      setGreeting("Good Afternoon , ");
      setGreetingMessage("Hope your day's going great so far ");
    } else if (hours >= 18 && hours < 23) {
      setGreeting("Good Evening , ");
      setGreetingMessage("Let’s wrap the day with growth");
    } else {
      setGreeting("Hello Night Learner , ");
      setGreetingMessage("Knowledge shines brightest at night");
    }
  }, []);

  // fetch contents
  const [contentList, setContentList] = useState<Record<string, any>[] | null>(null);
  useEffect(() => {
    if (!user || !isAuthenticated) return;
    (async () => {
      try {
        setContentList(null);
        await axios.get(`/api/feed/get-list?filter=${activeTab}`)
          .then(res => {
            const list = res.data.data;
            setContentList(list);
          })
      } catch (error) {

      }
    })();

  }, [activeTab, user, isAuthenticated]);

  // continue content
  const continueContent = (contentList && contentList?.length > 0) ? contentList[0] : null;
  const contentKey = continueContent?.type === "test" ? continueContent?.testSeriesKey : continueContent?.courseKey;
  const typeMap: Record<string, any> = {
    course: "course",
    test: "test-series"
  }


  // set the page title
  useEffect(() => {
    document.title = "Quronest | Home";
  }, []);


  return (
    <HomeAuthRoute>
      <div className="page-container container mx-auto flex flex-col gap-6 my-6">

        {/* Header */}
        <div className="rounded-lg p-10 w-full primary-grad  max-sm:p-5">
          <div className="mb-7 max-md:mb-10">
            <h1 className="text-4xl font-medium mb-2"> {greeting}<span className="text-[var(--primary)]">{user?.fullName?.split(" ")[0]}</span> </h1>
            <h4 className="text-[var(--primary)] text-xl">{greetingMessage}</h4>
          </div>
          {/* previous content continuation */}
          {continueContent &&
            <div className="flex items-center gap-4 max-md:flex-col max-md:items-start max-md:gap-2">
              <Button
                onClick={() => router.push(`/${typeMap[continueContent?.type]}/${contentKey}/${continueContent?.nextContent.contentType}/${continueContent?.nextContent.key}`)}
              >
                <span><CirclePlay /></span>
                <span>Continue Learning</span>
              </Button>
              <div className="flex items-start text-[var(--primary)]  cursor-pointer hover:brightness-80 transition-all duration-200 max-md:text-sm" onClick={() => router.push(`/${typeMap[continueContent?.type]}/${contentKey}`)}>
                <div className="flex items-center">
                  <span>Next</span>
                  <StepForward size={13} className="mr-2 ml-1" fill="var(--primary)" />
                </div>
                <div className="flex items-center flex-wrap">
                  <span className="line-clamp-1">{continueContent?.title}</span>
                  <Dot />
                  <span>{continueContent?.percentCompleted || 0}% Complete</span>
                </div>
              </div>
            </div>
          }
        </div>
        {/* Your contents and add new btn */}
        <div className="py-3 sticky top-[62px] bg-background">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xl">Your Creations</h3>
            <Button variant="outline" onClick={() => router.push('/assistant?tab=create&mode=course')}>
              <Plus size={15} />
              <span >Create new</span>
            </Button>
          </div>
          {/* Toggle Pills */}
          <div className="flex">
            <Toggle tabList={courseNavOpts} activeTab="ongoing" onToggle={(done) => (setActiveTab(done))} />
          </div>
        </div>

        <div>
          {/* Blank and loader */}
          {contentList === null &&
            <div className="flex items-center justify-center gap-5">
              <Loader />
              <span className="text-[var(--text-light)]">Loading contents...</span>
            </div>
          }

          {contentList?.length === 0 &&
            <div className="flex flex-col items-center justify-center gap-4 mt-10">
              <div>
                {activeTab === 'completed'
                  ? "You don't have any completed contents!"
                  : "You don't have any ongoing contents!"
                }
              </div>
              <Button className="h-15 sm:w-[30em] w-full justify-center text-lg" onClick={() => router.push('/assistant?tab=create&mode=course')}>
                <Plus size={18} />
                Create new course
              </Button>
            </div>
          }

          {/* Course Cards */}
          <div className="flex flex-col w-100%  gap-4">
            {contentList?.map((content, index) => (
              <ContentCard key={index} data={content} type={content.type} />
            ))}
          </div>
        </div>
      </div>
    </HomeAuthRoute>
  );
}