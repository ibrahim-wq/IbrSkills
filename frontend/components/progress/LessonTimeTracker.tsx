"use client";

import {
  useCallback,
  useEffect,
  useRef,
} from "react";

type Props = {
  lessonId: string;
};

const SAVE_INTERVAL_SECONDS = 15;

export default function LessonTimeTracker({
  lessonId,
}: Props) {
  const unsavedSecondsRef = useRef(0);
  const savingRef = useRef(false);

  /*
   * =========================================================
   * SAVE TIME
   * =========================================================
   */

  const saveTime = useCallback(async () => {
    if (
      savingRef.current ||
      unsavedSecondsRef.current <= 0
    ) {
      return;
    }

    const seconds =
      unsavedSecondsRef.current;

    /*
     * Clear the current batch before sending it.
     * If saving fails, the seconds are restored below.
     */
    unsavedSecondsRef.current = 0;
    savingRef.current = true;

    try {
      const response = await fetch(
        "/api/progress/time",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            lessonId,
            seconds,
          }),

          /*
           * Allows the browser to continue the request
           * during page unload/navigation.
           */
          keepalive: true,
        }
      );

      if (!response.ok) {
        /*
         * Restore unsaved time if the request failed.
         */
        unsavedSecondsRef.current +=
          seconds;
      }
    } catch (error) {
      console.error(
        "Lesson time tracking error:",
        error
      );

      /*
       * Restore unsaved time so a later attempt
       * can save it.
       */
      unsavedSecondsRef.current +=
        seconds;
    } finally {
      savingRef.current = false;
    }
  }, [lessonId]);

  /*
   * =========================================================
   * TIME TRACKING
   * =========================================================
   */

  useEffect(() => {
    let lastTimestamp = Date.now();

    /*
     * ---------------------------------------------------------
     * TRACK ELAPSED TIME
     * ---------------------------------------------------------
     */

    function trackTime() {
      const now = Date.now();

      const elapsedSeconds = Math.floor(
        (now - lastTimestamp) / 1000
      );

      if (elapsedSeconds > 0) {
        unsavedSecondsRef.current +=
          elapsedSeconds;

        /*
         * Keep the remaining partial second so timing
         * stays accurate across multiple calls.
         */
        lastTimestamp =
          now -
          ((now - lastTimestamp) % 1000);
      }

      /*
       * Save approximately every 15 seconds.
       */
      if (
        unsavedSecondsRef.current >=
        SAVE_INTERVAL_SECONDS
      ) {
        void saveTime();
      }
    }

    /*
     * ---------------------------------------------------------
     * VISIBILITY CHANGE
     * ---------------------------------------------------------
     */

    function handleVisibilityChange() {
      if (
        document.visibilityState === "hidden"
      ) {
        /*
         * Capture time accumulated before the page
         * became hidden.
         */
        trackTime();

        /*
         * Try to save immediately.
         */
        void saveTime();
      } else {
        /*
         * Restart timing from the moment the page
         * becomes visible again.
         */
        lastTimestamp = Date.now();
      }
    }

    /*
     * ---------------------------------------------------------
     * BEFORE UNLOAD
     * ---------------------------------------------------------
     */

    function handleBeforeUnload() {
      trackTime();

      const seconds =
        unsavedSecondsRef.current;

      if (seconds <= 0) {
        return;
      }

      /*
       * Clear the local batch because sendBeacon
       * is being used to send it.
       */
      unsavedSecondsRef.current = 0;

      const payload = JSON.stringify({
        lessonId,
        seconds,
      });

      navigator.sendBeacon(
        "/api/progress/time",
        new Blob([payload], {
          type: "application/json",
        })
      );
    }

    /*
     * ---------------------------------------------------------
     * INTERVAL
     * ---------------------------------------------------------
     */

    const interval = window.setInterval(
      trackTime,
      1000
    );

    /*
     * ---------------------------------------------------------
     * EVENT LISTENERS
     * ---------------------------------------------------------
     */

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    window.addEventListener(
      "beforeunload",
      handleBeforeUnload
    );

    /*
     * ---------------------------------------------------------
     * CLEANUP
     * ---------------------------------------------------------
     */

    return () => {
      window.clearInterval(interval);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      window.removeEventListener(
        "beforeunload",
        handleBeforeUnload
      );

      /*
       * Capture any remaining time when the component
       * unmounts or lesson changes.
       */
      trackTime();

      void saveTime();
    };
  }, [lessonId, saveTime]);

  return null;
}